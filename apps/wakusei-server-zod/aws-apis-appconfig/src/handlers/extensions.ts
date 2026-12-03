import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionListSchema,
  ExtensionSchema,
  ExtensionsSchema,
  ParameterSchema,
  TagValueSchema,
} from '../components'

export const getExtensions = os
  .route({
    method: 'GET',
    path: '/extensions',
    description:
      'Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      next_token: z.string().min(1).max(2048).exactOptional(),
      name: z.string().min(1).max(64).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ExtensionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensions = os
  .route({
    method: 'POST',
    path: '/extensions',
    description:
      '<p>Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration.</p> <p>You can create your own extensions or use the Amazon Web Services authored extensions provided by AppConfig. For most use cases, to create your own extension, you must create an Lambda function to perform any computation and processing defined in the extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
        }),
      Description: z
        .string()
        .min(0)
        .max(1024)
        .meta({ description: 'Information about the extension.' })
        .exactOptional(),
      Actions: z
        .record(z.string(), ActionListSchema)
        .meta({ description: 'The actions defined in the extension.' }),
      Parameters: z
        .record(z.string(), ParameterSchema)
        .meta({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        })
        .exactOptional(),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsExtensionIdentifier = os
  .route({
    method: 'GET',
    path: '/extensions/{ExtensionIdentifier}',
    description: 'Returns information about an AppConfig extension.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExtensionIdentifier: z.string().min(1).max(2048),
      version_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtensionsExtensionIdentifier = os
  .route({
    method: 'DELETE',
    path: '/extensions/{ExtensionIdentifier}',
    description:
      'Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExtensionIdentifier: z.string().min(1).max(2048),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtensionsExtensionIdentifier = os
  .route({
    method: 'PATCH',
    path: '/extensions/{ExtensionIdentifier}',
    description:
      'Updates an AppConfig extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExtensionIdentifier: z.string().min(1).max(2048),
      Description: z
        .string()
        .min(0)
        .max(1024)
        .meta({ description: 'Information about the extension.' })
        .exactOptional(),
      Actions: z
        .record(z.string(), ActionListSchema)
        .meta({ description: 'The actions defined in the extension.' })
        .exactOptional(),
      Parameters: z
        .record(z.string(), ParameterSchema)
        .meta({ description: 'One or more parameters for the actions called by the extension.' })
        .exactOptional(),
      VersionNumber: z.int().meta({ description: 'The extension version number.' }).exactOptional(),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
