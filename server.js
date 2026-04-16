import express from "express"
import env from "dotenv"
import { writeFile, readFile } from 'fs/promises'

env.config()
const app = express()
const PORT = process.env.PORT || 3000

app.get("/", async (res, req) => {
    await write({
        den: "den",
        ne: "net",
        dima: "dima"
    })
    const data = await read()
    console.log(data)
})

app.listen(PORT, () => {
    console.log(`Server start on http://localhost:${PORT}`)
})

async function write(addData, path = "./data.json") {
    try {
        let data = {}
        const content = await readFile(
            path
        )
        data = JSON.parse(content)

        Object.keys(addData).forEach((key) => {
            data[key] = addData[key]
        })

        await writeFile(
            path,
            JSON.stringify(data, null, 2)
        )

    } catch (e) {
        console.log(e)
    }
}

async function reWrite(addData, path = "./data.json") {
    try {
        let data = addData
        await writeFile(
            path,
            JSON.stringify(data, null, 2)
        )

    } catch (e) {
        console.log(e)
    }
}

async function read(path = "./data.json") {
    try {
        let data = {}
        const content = await readFile(
            path
        )
        data = JSON.parse(content)
        return data
    } catch (e) {
        console.log(e)
    }
}
