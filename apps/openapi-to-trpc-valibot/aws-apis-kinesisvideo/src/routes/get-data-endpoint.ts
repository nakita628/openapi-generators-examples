import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDataEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const getDataEndpointRouter = t.router({
  postGetDataEndpoint: t.procedure
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
            ),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
