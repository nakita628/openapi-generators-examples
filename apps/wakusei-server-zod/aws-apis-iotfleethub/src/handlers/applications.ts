import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DescribeApplicationResponseSchema,
  ListApplicationsResponseSchema,
  TagValueSchema,
  UpdateApplicationResponseSchema,
} from '../components'

export const getApplications = os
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
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplications = os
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
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationId = os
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
  .output(DescribeApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationId = os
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
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationId = os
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
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
