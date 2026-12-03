import { os } from '@orpc/server'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/segments',
    tags: ['Segment'],
    summary: 'Get Segment',
    description:
      "You can add certain public fields in the query string and the system will attempt to fulfill it. Values such as `cultureInfo` and `utm` are overwriteable, just keep in mind such changes will not be reflected in the client's session.\n\r\n\rIf you wish to change the value on the session (and thus be reflected on the segment without special query strings), then use the PATCH request to session.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
