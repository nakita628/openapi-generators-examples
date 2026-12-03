import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDataEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const getDataEndpointRouter = t.router({
  postGetDataEndpoint: t.procedure
    .input(
      z.object({
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
          })
          .exactOptional(),
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
          })
          .exactOptional(),
        APIName: z
          .enum([
            'PUT_MEDIA',
            'GET_MEDIA',
            'LIST_FRAGMENTS',
            'GET_MEDIA_FOR_FRAGMENT_LIST',
            'GET_HLS_STREAMING_SESSION_URL',
            'GET_DASH_STREAMING_SESSION_URL',
            'GET_CLIP',
            'GET_IMAGES',
          ])
          .meta({ description: 'The name of the API action for which to get an endpoint.' }),
      }),
    )
    .output(GetDataEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
