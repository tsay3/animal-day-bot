import { AtpAgent } from '@atproto/api';
import * as dotenv from 'dotenv';
import { CronJob } from 'cron';
import * as process from 'process';
const yaml = require('js-yaml');
const fs = require('fs');

interface holiday {
    name: string,
    schedule: string,
    message: string
}

let holidays : holiday[] = [];

try {
    let animals = yaml.load(fs.readFileSync('src/animals.yaml', 'utf8'));
    holidays = animals["holidays"];
} catch (e) {
    console.log(e);
}

dotenv.config();

const agent = new AtpAgent({
    service: 'https://bsky.social',
})

async function announce_holiday(message: string, name: string) {
    if (message == "") {
        message = "Today is " + name + "!!!";
    }
    await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
    await agent.post({text: message});
}

holidays.forEach((day, index) => {
    // console.log(index, day.name);

    let job = new CronJob(day.schedule, () => {announce_holiday(day.message, day.name)});
    job.start();
})