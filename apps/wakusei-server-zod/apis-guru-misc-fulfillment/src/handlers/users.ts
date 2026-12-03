import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'About Me',
    description:
      "Returns the user profile of the access token's owner. This could be useful if managing multiple accounts or confirming validity of a token.",
    successDescription: 'User',
  })
  .output(
    z
      .object({
        apiKey: z.string().meta({ description: 'Depricated', deprecated: true }).exactOptional(),
        contactInfo: z
          .object({
            apiKey: z
              .string()
              .meta({ description: 'Depricated', deprecated: true })
              .exactOptional(),
            contactInfo: z
              .lazy(
                () =>
                  Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
              )
              .exactOptional(),
            createDate: z.iso.datetime({ offset: true }).exactOptional(),
            deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
            id: z.int(),
            merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
            name: z.string().exactOptional(),
            status: z.boolean().exactOptional(),
            updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
            updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
            username: z.string().exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        createDate: z.iso.datetime({ offset: true }).exactOptional(),
        deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
        id: z.int(),
        merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
        name: z.string().exactOptional(),
        status: z.boolean().exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
        username: z.string().exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
