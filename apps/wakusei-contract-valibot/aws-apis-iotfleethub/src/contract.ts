import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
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
      v.object({
        applicationName: v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the web application.'),
        ),
        applicationDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('An optional description of the web application.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/^arn:[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(1600)),
          v.description(
            '<p>The ARN of the role that the web application assumes when it interacts with AWS IoT Core.</p> <note> <p>The name of the role must be in the form <code>AWSIotFleetHub_<i>random_string</i> </code>.</p> </note>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A set of key/value pairs that you can use to manage the web application resource.',
            ),
          ),
        ),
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
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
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
      v.object({
        applicationId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        applicationName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('The name of the web application.'),
          ),
        ),
        applicationDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[ -~]*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('An optional description of the web application.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
    .input(v.object({ resourceArn: v.string() }))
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
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The new or modified tags for the resource.'),
        ),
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
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
