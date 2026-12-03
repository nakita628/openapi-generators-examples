import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsUpdate = os
  .route({
    method: 'POST',
    path: '/groups.update',
    tags: ['Groups'],
    summary: 'Update a group',
    description:
      "Update an existing group's name. The group is identified by its unique identifier.",
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(255)
        .meta({ examples: ['Designers'] }),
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
