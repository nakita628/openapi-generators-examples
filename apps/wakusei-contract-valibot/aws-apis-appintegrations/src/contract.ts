import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(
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
      v.object({
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the DataIntegration.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('A description of the DataIntegration.'),
          ),
        ),
        KmsKey: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The KMS key for the DataIntegration.'),
        ),
        SourceURI: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description('The URI of the data source.'),
        ),
        ScheduleConfig: v.pipe(
          v.partial(
            v.object({
              FirstExecutionFrom: v.intersect([
                NonBlankStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                  ),
                ),
              ]),
              Object: v.intersect([
                ObjectSchema,
                v.pipe(
                  v.any(),
                  v.description('The name of the object to pull from the data source.'),
                ),
              ]),
              ScheduleExpression: v.intersect([
                NonBlankStringSchema,
                v.pipe(
                  v.any(),
                  v.description('How often the data should be pulled from data source.'),
                ),
              ]),
            }),
          ),
          v.description('The name of the data and how often it should be pulled from the source.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
        FileConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Folders: v.intersect([
                  FolderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Identifiers for the source folders to pull all files from recursively.',
                    ),
                  ),
                ]),
                Filters: v.intersect([
                  FieldsMapSchema,
                  v.pipe(
                    v.any(),
                    v.description('Restrictions for what files should be pulled from the source.'),
                  ),
                ]),
              }),
            ),
            v.description('The configuration for what files should be pulled from the source.'),
          ),
        ),
        ObjectConfiguration: v.optional(
          v.pipe(
            v.record(v.string(), FieldsMapSchema),
            v.description('The configuration for what data should be pulled from the source.'),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(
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
      v.object({
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the event integration.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('The description of the event integration.'),
          ),
        ),
        EventFilter: v.pipe(
          v.partial(
            v.object({
              Source: v.intersect([
                SourceSchema,
                v.pipe(v.any(), v.description('The source of the events.')),
              ]),
            }),
          ),
          v.description('The event filter.'),
        ),
        EventBridgeBus: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The EventBridge bus.'),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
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
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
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
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the DataIntegration.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('A description of the DataIntegration.'),
          ),
        ),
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
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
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
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('The description of the event inegration.'),
          ),
        ),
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
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(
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
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
