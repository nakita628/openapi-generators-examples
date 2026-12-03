import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AllowCredentialsSchema,
  AllowMethodsListSchema,
  AllowOriginsListSchema,
  CreateFunctionUrlConfigResponseSchema,
  GetFunctionUrlConfigResponseSchema,
  HeadersListSchema,
  ListFunctionUrlConfigsResponseSchema,
  MaxAgeSchema,
  UpdateFunctionUrlConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20211031Router = t.router({
  get20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .output(GetFunctionUrlConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        AuthType: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS_IAM']),
            v.description(
              'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
            ),
          ),
        ),
        Cors: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  AllowCredentialsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  AllowMethodsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  AllowOriginsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  MaxAgeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
            ),
          ),
        ),
        InvokeMode: v.optional(
          v.pipe(
            v.picklist(['BUFFERED', 'RESPONSE_STREAM']),
            v.description(
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFunctionUrlConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        AuthType: v.pipe(
          v.picklist(['NONE', 'AWS_IAM']),
          v.description(
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          ),
        ),
        Cors: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  AllowCredentialsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  AllowMethodsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  AllowOriginsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  MaxAgeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
            ),
          ),
        ),
        InvokeMode: v.optional(
          v.pipe(
            v.picklist(['BUFFERED', 'RESPONSE_STREAM']),
            v.description(
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(CreateFunctionUrlConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Qualifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20211031FunctionsFunctionNameUrls: t.procedure
    .input(
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(ListFunctionUrlConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
