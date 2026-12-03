import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvokeEndpointAsyncOutputSchema, InvokeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  postEndpointsEndpointNameInvocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          Body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 6291456, {
              expected: 'a string of at most 6291456 characters',
            }),
          ).annotate({
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvokeEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvokeEndpointAsyncOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
