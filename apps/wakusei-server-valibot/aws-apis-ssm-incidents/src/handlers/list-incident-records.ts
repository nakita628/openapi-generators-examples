import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListIncidentRecordsOutputSchema } from '../components'

export const postListIncidentRecords = os
  .route({
    method: 'POST',
    path: '/listIncidentRecords',
    description:
      'Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            "<p>Filters the list of incident records you want to search through. You can filter on the following keys:</p> <ul> <li> <p> <code>creationTime</code> </p> </li> <li> <p> <code>impact</code> </p> </li> <li> <p> <code>status</code> </p> </li> <li> <p> <code>createdBy</code> </p> </li> </ul> <p>Note the following when when you use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all incident records.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns incident records that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns incident records that match any of the values provided.</p> </li> </ul>",
          ),
        ),
      ),
    }),
  )
  .output(ListIncidentRecordsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
