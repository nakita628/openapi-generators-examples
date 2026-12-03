import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateDatasetContentResponseSchema,
  CreateDatasetResponseSchema,
  DatasetActionSchema,
  DatasetContentDeliveryRuleSchema,
  DatasetTriggerSchema,
  DescribeDatasetResponseSchema,
  GetDatasetContentResponseSchema,
  LateDataRuleSchema,
  ListDatasetContentsResponseSchema,
  ListDatasetsResponseSchema,
  MaxVersionsSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
  UnlimitedVersioningSchema,
} from '../components'

export const getDatasets = os
  .route({
    method: 'GET',
    path: '/datasets',
    description: 'Retrieves information about datasets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({
    method: 'POST',
    path: '/datasets',
    description:
      'Used to create a dataset. A dataset stores data retrieved from a data store by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application). This operation creates the skeleton of a dataset. The dataset can be populated manually by calling <code>CreateDatasetContent</code> or automatically according to a trigger you specify.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The name of the dataset.'),
      ),
      actions: v.pipe(
        v.pipe(v.array(DatasetActionSchema), v.length(1)),
        v.description('A list of actions that create the dataset contents.'),
      ),
      triggers: v.optional(
        v.pipe(
          v.pipe(v.array(DatasetTriggerSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
          ),
        ),
      ),
      contentDeliveryRules: v.optional(
        v.pipe(
          v.pipe(v.array(DatasetContentDeliveryRuleSchema), v.minLength(0), v.maxLength(20)),
          v.description(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        ),
      ),
      retentionPeriod: v.optional(
        v.pipe(
          v.partial(
            v.object({
              unlimited: v.intersect([
                UnlimitedRetentionPeriodSchema,
                v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
              ]),
              numberOfDays: v.intersect([
                RetentionPeriodInDaysSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('How long, in days, message data is kept.'),
        ),
      ),
      versioningConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              unlimited: v.intersect([
                UnlimitedVersioningSchema,
                v.pipe(
                  v.any(),
                  v.description('If true, unlimited versions of dataset contents are kept.'),
                ),
              ]),
              maxVersions: v.intersect([
                MaxVersionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about the versioning of dataset contents.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('Metadata which can be used to manage the dataset.'),
        ),
      ),
      lateDataRules: v.optional(
        v.pipe(
          v.pipe(v.array(LateDataRuleSchema), v.length(1)),
          v.description(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
        ),
      ),
    }),
  )
  .output(CreateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetNameContent = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}/content',
    description: 'Retrieves the contents of a dataset as presigned URIs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      versionId: v.optional(v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36))),
    }),
  )
  .output(GetDatasetContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsDatasetNameContent = os
  .route({
    method: 'POST',
    path: '/datasets/{datasetName}/content',
    description:
      'Creates the content of a dataset by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      versionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36)),
          v.description(
            'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
        ),
      ),
    }),
  )
  .output(CreateDatasetContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetNameContent = os
  .route({
    method: 'DELETE',
    path: '/datasets/{datasetName}/content',
    description: 'Deletes the content of the specified dataset.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      versionId: v.optional(v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetName = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}',
    description: 'Retrieves information about a dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasetsDatasetName = os
  .route({
    method: 'PUT',
    path: '/datasets/{datasetName}',
    description: 'Updates the settings of a dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      actions: v.pipe(
        v.pipe(v.array(DatasetActionSchema), v.length(1)),
        v.description('A list of <code>DatasetAction</code> objects.'),
      ),
      triggers: v.optional(
        v.pipe(
          v.pipe(v.array(DatasetTriggerSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
          ),
        ),
      ),
      contentDeliveryRules: v.optional(
        v.pipe(
          v.pipe(v.array(DatasetContentDeliveryRuleSchema), v.minLength(0), v.maxLength(20)),
          v.description(
            'When dataset contents are created, they are delivered to destinations specified here.',
          ),
        ),
      ),
      retentionPeriod: v.optional(
        v.pipe(
          v.partial(
            v.object({
              unlimited: v.intersect([
                UnlimitedRetentionPeriodSchema,
                v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
              ]),
              numberOfDays: v.intersect([
                RetentionPeriodInDaysSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('How long, in days, message data is kept.'),
        ),
      ),
      versioningConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              unlimited: v.intersect([
                UnlimitedVersioningSchema,
                v.pipe(
                  v.any(),
                  v.description('If true, unlimited versions of dataset contents are kept.'),
                ),
              ]),
              maxVersions: v.intersect([
                MaxVersionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about the versioning of dataset contents.'),
        ),
      ),
      lateDataRules: v.optional(
        v.pipe(
          v.pipe(v.array(LateDataRuleSchema), v.length(1)),
          v.description(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetName = os
  .route({
    method: 'DELETE',
    path: '/datasets/{datasetName}',
    description:
      '<p>Deletes the specified dataset.</p> <p>You do not have to delete the content of the dataset before you perform this operation.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetNameContents = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetName}/contents',
    description: 'Lists information about dataset contents that have been created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      datasetName: v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      scheduledOnOrAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      scheduledBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(ListDatasetContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
