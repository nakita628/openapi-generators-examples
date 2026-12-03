import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the dataset.'),
      actions: type(type(DatasetActionSchema).array())
        .and(type('unknown[] == 1'))
        .describe('A list of actions that create the dataset contents.'),
      'triggers?': type(type(DatasetTriggerSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
        ),
      'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
      'versioningConfiguration?': type({
        'unlimited?': type(UnlimitedVersioningSchema).and(
          type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
        ),
        'maxVersions?': type(MaxVersionsSchema).and(
          type('unknown').describe(
            'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
          ),
        ),
      }).describe('Information about the versioning of dataset contents.'),
      'tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Metadata which can be used to manage the dataset.'),
      'lateDataRules?': type(type(LateDataRuleSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'versionId?': type('string')
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'versionId?': type('string')
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'versionId?': type('string')
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      actions: type(type(DatasetActionSchema).array())
        .and(type('unknown[] == 1'))
        .describe('A list of <code>DatasetAction</code> objects.'),
      'triggers?': type(type(DatasetTriggerSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
        ),
      'contentDeliveryRules?': type(type(DatasetContentDeliveryRuleSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      'retentionPeriod?': type({
        'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
          type('unknown').describe('If true, message data is kept indefinitely.'),
        ),
        'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
          type('unknown').describe(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      }).describe('How long, in days, message data is kept.'),
      'versioningConfiguration?': type({
        'unlimited?': type(UnlimitedVersioningSchema).and(
          type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
        ),
        'maxVersions?': type(MaxVersionsSchema).and(
          type('unknown').describe(
            'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
          ),
        ),
      }).describe('Information about the versioning of dataset contents.'),
      'lateDataRules?': type(type(LateDataRuleSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      datasetName: type('string')
        .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'scheduledOnOrAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'scheduledBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ListDatasetContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
