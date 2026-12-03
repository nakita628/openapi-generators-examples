import { os } from '@orpc/server'
import * as z from 'zod'
import { SMTPTestSchema, SettingsSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    tags: ['Settings'],
    description: 'returns settings from DB',
    successDescription: 'settings object',
  })
  .output(z.object({ data: SettingsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSettings = os
  .route({
    method: 'PUT',
    path: '/settings',
    tags: ['Settings'],
    description: 'returns updated settings from the DB.',
    successDescription: 'updated settings object',
  })
  .input(SettingsSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsSmtpTest = os
  .route({
    method: 'POST',
    path: '/settings/smtp/test',
    tags: ['Settings'],
    description: 'test smtp settings',
    successDescription: 'updated SMTP test settings',
  })
  .input(SMTPTestSchema)
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
