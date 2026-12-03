import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema, PaginationSchema, SortingSchema } from '../components'

export const postEventsList = os
  .route({
    method: 'POST',
    path: '/events.list',
    tags: ['Events'],
    summary: 'List all events',
    description: 'Events are an audit trail of important events that happen in the knowledge base.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
