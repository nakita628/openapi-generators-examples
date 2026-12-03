import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateCustomMetricResponseSchema,
  DeleteCustomMetricResponseSchema,
  DescribeCustomMetricResponseSchema,
  TagSchema,
  UpdateCustomMetricResponseSchema,
} from '../components'

export const getCustomMetricMetricName = os
  .route({
    method: 'GET',
    path: '/custom-metric/{metricName}',
    description:
      '<p> Gets information about a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCustomMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DescribeCustomMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomMetricMetricName = os
  .route({
    method: 'POST',
    path: '/custom-metric/{metricName}',
    description:
      '<p> Use this API to define a Custom Metric published by your devices to Device Defender. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateCustomMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(128)),
          v.description(
            " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
          ),
        ),
      ),
      metricType: v.pipe(
        v.picklist(['string-list', 'ip-address-list', 'number-list', 'number']),
        v.description(
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(' Metadata that can be used to manage the custom metric. '),
        ),
      ),
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        ),
      ),
    }),
  )
  .output(CreateCustomMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomMetricMetricName = os
  .route({
    method: 'DELETE',
    path: '/custom-metric/{metricName}',
    description:
      '<p> Deletes a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCustomMetric</a> action.</p> <note> <p>Before you can delete a custom metric, you must first remove the custom metric from all security profiles it\'s a part of. The security profile associated with the custom metric can be found using the <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_ListSecurityProfiles.html">ListSecurityProfiles</a> API with <code>metricName</code> set to your custom metric name.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DeleteCustomMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomMetricMetricName = os
  .route({
    method: 'PATCH',
    path: '/custom-metric/{metricName}',
    description:
      '<p>Updates a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCustomMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      metricName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(128)),
        v.description(
          " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        ),
      ),
    }),
  )
  .output(UpdateCustomMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
