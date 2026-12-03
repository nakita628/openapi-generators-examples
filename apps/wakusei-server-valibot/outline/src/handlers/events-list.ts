import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
            ),
          ),
          actorId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to events performed by the selected user'),
          ),
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to events performed in the selected document'),
          ),
          collectionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to events performed in the selected collection'),
          ),
          auditLog: v.pipe(
            v.boolean(),
            v.description(
              'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
            ),
          ),
        }),
      ),
    ]),
  )
  .output(v.partial(v.object({ data: v.array(EventSchema), pagination: PaginationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
