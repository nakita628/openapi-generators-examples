import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InvokeEndpointAsyncOutputSchema, InvokeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  postEndpointsEndpointNameInvocations: t.procedure
    .input(
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
        Body: z
          .string()
          .max(6291456)
          .meta({
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
      }),
    )
    .output(InvokeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation: t.procedure
    .input(
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
      }),
    )
    .output(InvokeEndpointAsyncOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
