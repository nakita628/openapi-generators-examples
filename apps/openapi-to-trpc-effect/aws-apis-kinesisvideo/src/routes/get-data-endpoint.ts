import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDataEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const getDataEndpointRouter = t.router({
  postGetDataEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StreamName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
            }),
          ),
          StreamARN: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
            }),
          ),
          APIName: Schema.Literals([
            'PUT_MEDIA',
            'GET_MEDIA',
            'LIST_FRAGMENTS',
            'GET_MEDIA_FOR_FRAGMENT_LIST',
            'GET_HLS_STREAMING_SESSION_URL',
            'GET_DASH_STREAMING_SESSION_URL',
            'GET_CLIP',
            'GET_IMAGES',
          ]).annotate({ description: 'The name of the API action for which to get an endpoint.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDataEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
