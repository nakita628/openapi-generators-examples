import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateDataIntegrationResponseSchema,
  CreateEventIntegrationResponseSchema,
  DeleteDataIntegrationResponseSchema,
  DeleteEventIntegrationResponseSchema,
  FieldsMapSchema,
  FolderListSchema,
  GetDataIntegrationResponseSchema,
  GetEventIntegrationResponseSchema,
  ListDataIntegrationAssociationsResponseSchema,
  ListDataIntegrationsResponseSchema,
  ListEventIntegrationAssociationsResponseSchema,
  ListEventIntegrationsResponseSchema,
  ListTagsForResourceResponseSchema,
  NonBlankStringSchema,
  ObjectSchema,
  SourceSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateDataIntegrationResponseSchema,
  UpdateEventIntegrationResponseSchema,
} from './components'

export const contract = {
  getDataIntegrations: oc
    .route({
      method: 'GET',
      path: '/dataIntegrations',
      description:
        '<p>Returns a paginated list of DataIntegrations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataIntegrationsResponseSchema),
  postDataIntegrations: oc
    .route({
      method: 'POST',
      path: '/dataIntegrations',
      description:
        '<p>Creates and persists a DataIntegration resource.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <code>CreateDataIntegration</code> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' }),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
        KmsKey: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The KMS key for the DataIntegration.' }),
        SourceURI: z
          .string()
          .regex(
            /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
          )
          .min(1)
          .max(1000)
          .meta({ description: 'The URI of the data source.' }),
        ScheduleConfig: z
          .object({
            FirstExecutionFrom: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                  }),
              )
              .exactOptional(),
            Object: z
              .intersection(
                ObjectSchema,
                z
                  .any()
                  .meta({ description: 'The name of the object to pull from the data source.' }),
              )
              .exactOptional(),
            ScheduleExpression: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({ description: 'How often the data should be pulled from data source.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The name of the data and how often it should be pulled from the source.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        FileConfiguration: z
          .object({
            Folders: z
              .intersection(
                FolderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifiers for the source folders to pull all files from recursively.',
                  }),
              )
              .exactOptional(),
            Filters: z
              .intersection(
                FieldsMapSchema,
                z
                  .any()
                  .meta({
                    description: 'Restrictions for what files should be pulled from the source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The configuration for what files should be pulled from the source.',
          })
          .exactOptional(),
        ObjectConfiguration: z
          .record(z.string(), FieldsMapSchema)
          .meta({
            description: 'The configuration for what data should be pulled from the source.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDataIntegrationResponseSchema),
  getEventIntegrations: oc
    .route({
      method: 'GET',
      path: '/eventIntegrations',
      description: 'Returns a paginated list of event integrations in the account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventIntegrationsResponseSchema),
  postEventIntegrations: oc
    .route({
      method: 'POST',
      path: '/eventIntegrations',
      description:
        'Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the event integration.' }),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the event integration.' })
          .exactOptional(),
        EventFilter: z
          .object({
            Source: z
              .intersection(
                SourceSchema,
                z.any().meta({ description: 'The source of the events.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The event filter.' }),
        EventBridgeBus: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The EventBridge bus.' }),
        ClientToken: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateEventIntegrationResponseSchema),
  getDataIntegrationsIdentifier: oc
    .route({
      method: 'GET',
      path: '/dataIntegrations/{Identifier}',
      description:
        '<p>Returns information about the DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetDataIntegrationResponseSchema),
  deleteDataIntegrationsIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/dataIntegrations/{Identifier}',
      description:
        '<p>Deletes the DataIntegration. Only DataIntegrations that don\'t have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. </p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteDataIntegrationResponseSchema),
  patchDataIntegrationsIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/dataIntegrations/{Identifier}',
      description:
        '<p>Updates the description of a DataIntegration.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
      }),
    )
    .output(UpdateDataIntegrationResponseSchema),
  getEventIntegrationsName: oc
    .route({
      method: 'GET',
      path: '/eventIntegrations/{Name}',
      description: 'Returns information about the event integration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetEventIntegrationResponseSchema),
  deleteEventIntegrationsName: oc
    .route({
      method: 'DELETE',
      path: '/eventIntegrations/{Name}',
      description:
        'Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteEventIntegrationResponseSchema),
  patchEventIntegrationsName: oc
    .route({
      method: 'PATCH',
      path: '/eventIntegrations/{Name}',
      description: 'Updates the description of an event integration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the event inegration.' })
          .exactOptional(),
      }),
    )
    .output(UpdateEventIntegrationResponseSchema),
  getDataIntegrationsIdentifierAssociations: oc
    .route({
      method: 'GET',
      path: '/dataIntegrations/{Identifier}/associations',
      description:
        '<p>Returns a paginated list of DataIntegration associations in the account.</p> <note> <p>You cannot create a DataIntegration association for a DataIntegration that has been previously associated. Use a different DataIntegration, or recreate the DataIntegration using the <a href="https://docs.aws.amazon.com/appintegrations/latest/APIReference/API_CreateDataIntegration.html">CreateDataIntegration</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataIntegrationAssociationsResponseSchema),
  getEventIntegrationsNameAssociations: oc
    .route({
      method: 'GET',
      path: '/eventIntegrations/{Name}/associations',
      description: 'Returns a paginated list of event integration associations in the account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventIntegrationAssociationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          )
          .min(1)
          .max(2048),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds the specified tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          )
          .min(1)
          .max(2048),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes the specified tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          )
          .min(1)
          .max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
