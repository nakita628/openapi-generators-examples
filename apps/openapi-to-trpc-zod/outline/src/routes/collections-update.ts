import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema, PermissionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsUpdateRouter = t.router({
  postCollectionsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(100)
          .meta({ examples: ['Human Resources'] })
          .exactOptional(),
        description: z
          .string()
          .max(100000)
          .meta({
            description:
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            examples: ['HR documentation is confidential and should be handled with care.'],
          })
          .exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'A string that represents an icon in the outline-icons package or an emoji',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
          .exactOptional(),
        sharing: z
          .boolean()
          .meta({
            description: 'Whether public sharing of documents is allowed',
            examples: [false],
          })
          .exactOptional(),
        deprecatedReason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'The reason the collection was archived. Can only be updated on an archived collection.',
          })
          .exactOptional(),
        ownerIds: z
          .array(z.uuid())
          .max(5)
          .meta({
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
