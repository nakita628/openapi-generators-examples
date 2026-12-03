import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDataEndpointOutputSchema } from '../components'

export const postGetDataEndpoint = os
  .route({
    method: 'POST',
    path: '/getDataEndpoint',
    description:
      '<p>Gets an endpoint for a specified stream for either reading or writing. Use this endpoint in your application to read from the specified stream (using the <code>GetMedia</code> or <code>GetMediaForFragmentList</code> operations) or write to it (using the <code>PutMedia</code> operation). </p> <note> <p>The returned endpoint does not have the API name appended. The client needs to add the API name to the returned endpoint.</p> </note> <p>In the request, specify the stream either by <code>StreamName</code> or <code>StreamARN</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
          ),
        ),
      ),
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
          ),
        ),
      ),
      APIName: v.pipe(
        v.picklist([
          'PUT_MEDIA',
          'GET_MEDIA',
          'LIST_FRAGMENTS',
          'GET_MEDIA_FOR_FRAGMENT_LIST',
          'GET_HLS_STREAMING_SESSION_URL',
          'GET_DASH_STREAMING_SESSION_URL',
          'GET_CLIP',
          'GET_IMAGES',
        ]),
        v.description('The name of the API action for which to get an endpoint.'),
      ),
    }),
  )
  .output(GetDataEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
