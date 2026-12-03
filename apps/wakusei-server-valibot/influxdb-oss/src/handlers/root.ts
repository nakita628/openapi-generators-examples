import { os } from '@orpc/server'
import { RoutesSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Routes', 'System information endpoints'],
    summary: 'List all top level routes',
    description:
      'Retrieves all the top level routes for the InfluxDB API.\n\n#### Limitations\n\n- Only returns top level routes--for example, the response contains\n`"tasks":"/api/v2/tasks"`, and doesn\'t contain resource-specific routes\nfor tasks (`/api/v2/tasks/TASK_ID/...`).\n',
    successDescription:
      'Success.\nThe response body contains key-value pairs with the resource name and\ntop-level route.\n',
  })
  .output(RoutesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
