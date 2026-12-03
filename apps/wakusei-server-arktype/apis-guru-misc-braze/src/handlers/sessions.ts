import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSessionsDataSeries = os
  .route({
    method: 'GET',
    path: '/sessions/data_series',
    tags: ['Export', 'Session Analytics'],
    summary: 'App Sessions by Time',
    description:
      'This endpoint allows you to retrieve a series of the number of sessions for your app over a designated time period.\n\n### Components Used\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "sessions" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({
      'length?': type('string'),
      'unit?': type('string'),
      'ending_at?': type('string'),
      'app_id?': type('string'),
      'segment_id?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
