import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateClassificationJobResponseSchema,
  DailyScheduleSchema,
  DescribeClassificationJobResponseSchema,
  ListClassificationJobsResponseSchema,
  ListJobsSortAttributeNameSchema,
  ListOfListJobsFilterTermSchema,
  ListOfS3BucketDefinitionForJobSchema,
  MonthlyScheduleSchema,
  OrderBySchema,
  S3BucketCriteriaForJobSchema,
  ScopingSchema,
  StringSchema,
  UpdateClassificationJobResponseSchema,
  WeeklyScheduleSchema,
} from '../components'

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    description: 'Creates and defines the settings for a classification job.',
    successDescription: 'Success',
  })
  .input(
    type({
      'allowListIds?': type(StringSchema)
        .array()
        .describe(
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        ),
      clientToken: type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'customDataIdentifierIds?': type(StringSchema)
        .array()
        .describe(
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        ),
      'description?': type('string').describe(
        'A custom description of the job. The description can contain as many as 200 characters.',
      ),
      'initialRun?': type('boolean').describe(
        "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
      ),
      jobType: type("'ONE_TIME' | 'SCHEDULED'").describe(
        'The schedule for running a classification job. Valid values are:',
      ),
      'managedDataIdentifierIds?': type(StringSchema)
        .array()
        .describe(
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        ),
      'managedDataIdentifierSelector?': type("'ALL' | 'EXCLUDE' | 'INCLUDE' | 'NONE'").describe(
        'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
      ),
      name: type('string').describe(
        'A custom name for the job. The name can contain as many as 500 characters.',
      ),
      s3JobDefinition: type({
        'bucketCriteria?': type(S3BucketCriteriaForJobSchema).and(
          type('unknown').describe(
            "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          ),
        ),
        'bucketDefinitions?': type(ListOfS3BucketDefinitionForJobSchema).and(
          type('unknown').describe(
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          ),
        ),
        'scoping?': type(ScopingSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
          ),
        ),
      }).describe(
        "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
      ),
      'samplingPercentage?': type('number.integer').describe(
        'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
      ),
      'scheduleFrequency?': type({
        'dailySchedule?': type(DailyScheduleSchema).and(
          type('unknown').describe('Specifies a daily recurrence pattern for running the job.'),
        ),
        'monthlySchedule?': type(MonthlyScheduleSchema).and(
          type('unknown').describe('Specifies a monthly recurrence pattern for running the job.'),
        ),
        'weeklySchedule?': type(WeeklyScheduleSchema).and(
          type('unknown').describe('Specifies a weekly recurrence pattern for running the job.'),
        ),
      }).describe('Specifies the recurrence pattern for running a classification job.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    }),
  )
  .output(CreateClassificationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}',
    description: 'Retrieves the status and settings for a classification job.',
    successDescription: 'Success',
  })
  .input(type({ jobId: type('string') }))
  .output(DescribeClassificationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchJobsJobId = os
  .route({
    method: 'PATCH',
    path: '/jobs/{jobId}',
    description: 'Changes the status of a classification job.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string'),
      jobStatus: type(
        "'RUNNING' | 'PAUSED' | 'CANCELLED' | 'COMPLETE' | 'IDLE' | 'USER_PAUSED'",
      ).describe('The status of a classification job. Possible values are:'),
    }),
  )
  .output(UpdateClassificationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsList = os
  .route({
    method: 'POST',
    path: '/jobs/list',
    description: 'Retrieves a subset of information about one or more classification jobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filterCriteria?': type({
        'excludes?': type(ListOfListJobsFilterTermSchema).and(
          type('unknown').describe(
            'An array of objects, one for each condition that determines which jobs to exclude from the results.',
          ),
        ),
        'includes?': type(ListOfListJobsFilterTermSchema).and(
          type('unknown').describe(
            'An array of objects, one for each condition that determines which jobs to include in the results.',
          ),
        ),
      }).describe(
        'Specifies criteria for filtering the results of a request for information about classification jobs.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(ListJobsSortAttributeNameSchema).and(
          type('unknown').describe('The property to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a request for information about classification jobs.',
      ),
    }),
  )
  .output(ListClassificationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
