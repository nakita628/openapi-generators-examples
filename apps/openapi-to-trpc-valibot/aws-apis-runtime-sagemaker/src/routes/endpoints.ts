import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InvokeEndpointAsyncOutputSchema, InvokeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  postEndpointsEndpointNameInvocations: t.procedure
    .input(
      v.object({
        EndpointName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          v.maxCodePoints(63),
        ),
        Body: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(6291456)),
          v.description(
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          ),
        ),
      }),
    )
    .output(InvokeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation: t.procedure
    .input(
      v.object({
        EndpointName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
          v.maxCodePoints(63),
        ),
      }),
    )
    .output(InvokeEndpointAsyncOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
