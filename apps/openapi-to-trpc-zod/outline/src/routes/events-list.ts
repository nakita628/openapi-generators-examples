import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const eventsListRouter = t.router({
  postEventsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          name: z
            .string()
            .meta({
              description:
                'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
            })
            .exactOptional(),
          actorId: z
            .uuid()
            .meta({ description: 'Filter to events performed by the selected user' })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({ description: 'Filter to events performed in the selected document' })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({ description: 'Filter to events performed in the selected collection' })
            .exactOptional(),
          auditLog: z
            .boolean()
            .meta({
              description:
                'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(EventSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
