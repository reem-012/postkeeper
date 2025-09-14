import express, { Request, Response } from "express";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { stringify } from "node:querystring";

const app = express();
const port = 3000;
const serverUrl = `http://localhost:${port}`;

app.use(express.json());
app.use("/files", express.static(path.join(__dirname, "files")));

app.post("/", (req: Request, res: Response) => {
    const body: string = JSON.stringify(req.body);
    const uniqueHash: string = createHash("sha256").update(`${body}`).digest("hex").slice(-8);
    const fileName: string = `${uniqueHash}.txt`;
    const filePath: string = path.join(__dirname, "files", fileName);
    const fileUrl: string = `${serverUrl}/files/${fileName}`;
    console.log(body);
    const createFile = spawn("sh", ["-c", `echo '${body}' > ${filePath}`]);
    createFile.stdout.on("data", (data) => {
        console.log(`stdout: ${data}`);
    });

    createFile.stderr.on("data", (data) => {
        console.error(`stderr: ${data}`);
    });

    createFile.on("close", (code) => {
        if (code === 0) {
            console.log(`File created successfully: ${fileName}`);
            res.status(201).json({ 
                message: "File created successfully",
                url: fileUrl 
            });
        } else {
            console.error(`Failed to create file. Child process exited with code ${code}`);
            res.status(500).json({ error: "Failed to create file" });
        }
    });
});

app.listen(port, () => {
    console.log(`Server running on ${serverUrl}`);
});
