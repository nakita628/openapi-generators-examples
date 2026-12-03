import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DescribeApplicationResponseSchema,
  ListApplicationsResponseSchema,
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateApplicationResponseSchema,
} from './components'

export const contract = {
  getApplications: oc
    .route({
      method: 'GET',
      path: '/applications',
      description:
        '<p>Gets a list of Fleet Hub for AWS IoT Device Management web applications for the current account.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]+$/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    )
    .output(ListApplicationsResponseSchema),
  postApplications: oc
    .route({
      method: 'POST',
      path: '/applications',
      description:
        '<p>Creates a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationName: z
          .string()
          .regex(/^[ -~]*$/)
          .min(1)
          .max(100)
          .meta({ description: 'The name of the web application.' }),
        applicationDescription: z
          .string()
          .regex(/^[ -~]*$/)
          .min(1)
          .max(2048)
          .meta({ description: 'An optional description of the web application.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/^arn:[!-~]+$/)
          .min(1)
          .max(1600)
          .meta({
            description:
              '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A set of key/value pairs that you can use to manage the web application resource.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateApplicationResponseSchema),
  getApplicationsApplicationId: oc
    .route({
      method: 'GET',
      path: '/applications/{applicationId}',
      description:
        '<p>Gets information about a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeApplicationResponseSchema),
  deleteApplicationsApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/applications/{applicationId}',
      description:
        '<p>Deletes a Fleet Hub for AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteApplicationResponseSchema),
  patchApplicationsApplicationId: oc
    .route({
      method: 'PATCH',
      path: '/applications/{applicationId}',
      description:
        '<p>Updates information about a Fleet Hub for a AWS IoT Device Management web application.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        applicationName: z
          .string()
          .regex(/^[ -~]*$/)
          .min(1)
          .max(100)
          .meta({ description: 'The name of the web application.' })
          .exactOptional(),
        applicationDescription: z
          .string()
          .regex(/^[ -~]*$/)
          .min(1)
          .max(2048)
          .meta({ description: 'An optional description of the web application.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateApplicationResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        '<p>Lists the tags for the specified resource.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p>Adds to or modifies the tags of the specified resource. Tags are metadata which can be used to manage a resource.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The new or modified tags for the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        '<p>Removes the specified tags (metadata) from the resource.</p> <note> <p>Fleet Hub for AWS IoT Device Management is in public preview and is subject to change.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
