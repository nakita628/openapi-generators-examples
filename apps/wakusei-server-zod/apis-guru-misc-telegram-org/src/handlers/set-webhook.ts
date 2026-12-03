import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetWebhook = os
  .route({
    method: 'POST',
    path: '/setWebhook',
    description:
      "Use this method to specify a url and receive incoming updates via an outgoing webhook. Whenever there is an update for the bot, we will send an HTTPS POST request to the specified url, containing a JSON-serialized [Update](https://core.telegram.org/bots/api/#update). In case of an unsuccessful request, we will give up after a reasonable amount of attempts. Returns *True* on success.\n\nIf you'd like to make sure that the Webhook request comes from Telegram, we recommend using a secret path in the URL, e.g. `https://www.example.com/<token>`. Since nobody else knows your bot's token, you can be pretty sure it's us.",
  })
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
