import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsCreate = os
  .route({
    method: 'POST',
    path: '/groups.create',
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
  })
  .input(
    z.object({
      name: z
        .string()
        .max(255)
        .meta({ examples: ['Designers'] }),
      description: z
        .string()
        .max(2000)
        .nullable()
        .meta({ description: 'A short description of the group.' })
        .exactOptional(),
      icon: z
        .string()
        .nullable()
        .meta({ description: 'An icon or emoji to use as the group icon.' })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .nullable()
        .meta({ description: 'The color of the group icon in hex format.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: GroupSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
