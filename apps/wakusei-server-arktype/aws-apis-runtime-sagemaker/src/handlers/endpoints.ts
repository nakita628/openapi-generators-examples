import { os } from '@orpc/server'
import { type } from 'arktype'
import { InvokeEndpointAsyncOutputSchema, InvokeEndpointOutputSchema } from '../components'

export const postEndpointsEndpointNameInvocations = os
  .route({
    method: 'POST',
    path: '/endpoints/{EndpointName}/invocations',
    description:
      '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. </p> <p>For an overview of Amazon SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html">How It Works</a>. </p> <p>Amazon SageMaker strips all POST headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax. </p> <p>Calls to <code>InvokeEndpoint</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p> <p>A customer\'s model containers must respond to requests within 60 seconds. The model itself can have a maximum processing time of 60 seconds before responding to invocations. If your model is going to take 50-60 seconds of processing time, the SDK socket timeout should be set to be 70 seconds.</p> <note> <p>Endpoints are scoped to an individual account, and are not public. The URL does not contain the account ID, but Amazon SageMaker determines the account ID from the authentication token that is supplied by the caller.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      EndpointName: type('string')
        .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Body: type('string')
        .narrow(
          (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
        )
        .describe(
          '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
        ),
    }),
  )
  .output(InvokeEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation = os
  .route({
    method: 'POST',
    path: '/endpoints/{EndpointName}/async-invocations#X-Amzn-SageMaker-InputLocation',
    description:
      '<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner.</p> <p>Inference requests sent to this API are enqueued for asynchronous processing. The processing of the inference request may or may not complete before you receive a response from this API. The response from this API will not contain the result of the inference request but contain information about where you can locate it.</p> <p>Amazon SageMaker strips all <code>POST</code> headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax.</p> <p>Calls to <code>InvokeEndpointAsync</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      EndpointName: type('string')
        .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
    }),
  )
  .output(InvokeEndpointAsyncOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
