import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('Information about the extension.'),
        ),
      ),
      Actions: v.pipe(
        v.record(v.string(), ActionListSchema),
        v.description('The actions defined in the extension.'),
      ),
      Parameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterSchema),
          v.description(
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
          ),
        ),
      ),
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
    v.object({
      ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      version_number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('Information about the extension.'),
        ),
      ),
      Actions: v.optional(
        v.pipe(
          v.record(v.string(), ActionListSchema),
          v.description('The actions defined in the extension.'),
        ),
      ),
      Parameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterSchema),
          v.description('One or more parameters for the actions called by the extension.'),
        ),
      ),
      VersionNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The extension version number.')),
      ),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
