import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnalyticsModeSchema,
  BatchDeleteRecipeVersionResponseSchema,
  BucketOwnerSchema,
  BucketSchema,
  ColumnRangeSchema,
  ColumnSelectorListSchema,
  ColumnStatisticsConfigurationListSchema,
  ConditionExpressionListSchema,
  CreateDatasetResponseSchema,
  CreateProfileJobResponseSchema,
  CreateProjectResponseSchema,
  CreateRecipeJobResponseSchema,
  CreateRecipeResponseSchema,
  CreateRulesetResponseSchema,
  CreateScheduleResponseSchema,
  CsvOptionsSchema,
  DataCatalogInputDefinitionSchema,
  DataCatalogOutputSchema,
  DatabaseInputDefinitionSchema,
  DatabaseOutputSchema,
  DeleteDatasetResponseSchema,
  DeleteJobResponseSchema,
  DeleteProjectResponseSchema,
  DeleteRecipeVersionResponseSchema,
  DeleteRulesetResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeJobResponseSchema,
  DescribeJobRunResponseSchema,
  DescribeProjectResponseSchema,
  DescribeRecipeResponseSchema,
  DescribeRulesetResponseSchema,
  DescribeScheduleResponseSchema,
  EntityDetectorConfigurationSchema,
  ExcelOptionsSchema,
  FilesLimitSchema,
  FilterExpressionSchema,
  HiddenColumnListSchema,
  JobNameSchema,
  JobSizeSchema,
  JsonOptionsSchema,
  KeySchema,
  ListDatasetsResponseSchema,
  ListJobRunsResponseSchema,
  ListJobsResponseSchema,
  ListProjectsResponseSchema,
  ListRecipeVersionsResponseSchema,
  ListRecipesResponseSchema,
  ListRulesetsResponseSchema,
  ListSchedulesResponseSchema,
  ListTagsForResourceResponseSchema,
  MetadataSchema,
  OutputSchema,
  PathParametersMapSchema,
  PublishRecipeResponseSchema,
  RecipeActionSchema,
  RecipeNameSchema,
  RecipeStepSchema,
  RecipeVersionSchema,
  RowRangeSchema,
  RuleSchema,
  S3LocationSchema,
  SampleModeSchema,
  SampleSizeSchema,
  SampleTypeSchema,
  SendProjectSessionActionResponseSchema,
  StartColumnIndexSchema,
  StartJobRunResponseSchema,
  StartProjectSessionResponseSchema,
  StartRowIndexSchema,
  StatisticsConfigurationSchema,
  StopJobRunResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateDatasetResponseSchema,
  UpdateProfileJobResponseSchema,
  UpdateProjectResponseSchema,
  UpdateRecipeJobResponseSchema,
  UpdateRecipeResponseSchema,
  UpdateRulesetResponseSchema,
  UpdateScheduleResponseSchema,
  ValidationConfigurationSchema,
} from './components'

export const contract = {
  postRecipesNameBatchDeleteRecipeVersion: oc
    .route({
      method: 'POST',
      path: '/recipes/{name}/batchDeleteRecipeVersion',
      description:
        "<p>Deletes one or more versions of a recipe at a time.</p> <p>The entire request will be rejected if:</p> <ul> <li> <p>The recipe does not exist.</p> </li> <li> <p>There is an invalid version identifier in the list of versions.</p> </li> <li> <p>The version list is empty.</p> </li> <li> <p>The version list size exceeds 50.</p> </li> <li> <p>The version list contains duplicate entries.</p> </li> </ul> <p>The request will complete successfully, but with partial failures, if:</p> <ul> <li> <p>A version does not exist.</p> </li> <li> <p>A version is being used by a job.</p> </li> <li> <p>You specify <code>LATEST_WORKING</code>, but it's being used by a project.</p> </li> <li> <p>The version fails to be deleted.</p> </li> </ul> <p>The <code>LATEST_WORKING</code> version will only be deleted if the recipe has no other versions. If you try to delete <code>LATEST_WORKING</code> while other versions exist (or if they can't be deleted), then <code>LATEST_WORKING</code> will be listed as partial failure in the response.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        RecipeVersions: type(type(RecipeVersionSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
          ),
      }),
    )
    .output(BatchDeleteRecipeVersionResponseSchema),
  getDatasets: oc
    .route({
      method: 'GET',
      path: '/datasets',
      description: 'Lists all of the DataBrew datasets.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postDatasets: oc
    .route({
      method: 'POST',
      path: '/datasets',
      description: 'Creates a new DataBrew dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this dataset.',
        ),
      }),
    )
    .output(CreateDatasetResponseSchema),
  postProfileJobs: oc
    .route({
      method: 'POST',
      path: '/profileJobs',
      description: 'Creates a new job to analyze a dataset and create its data profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        DatasetName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the dataset that this job is to act upon.'),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
          .describe(
            'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of nodes that DataBrew can use when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        OutputLocation: type({
          'Bucket?': type(BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
          'Key?': type(KeySchema).and(
            type('unknown').describe('The unique name of the object in the bucket.'),
          ),
          'BucketOwner?': type(BucketOwnerSchema).and(
            type('unknown').describe('The Amazon Web Services account ID of the bucket owner.'),
          ),
        }).describe(
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
        ),
        'Configuration?': type({
          'DatasetStatisticsConfiguration?': type(StatisticsConfigurationSchema).and(
            type('unknown').describe(
              'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
            ),
          ),
          'ProfileColumns?': type(ColumnSelectorListSchema).and(
            type('unknown').describe(
              'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
            ),
          ),
          'ColumnStatisticsConfigurations?': type(ColumnStatisticsConfigurationListSchema).and(
            type('unknown').describe(
              'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
            ),
          ),
          'EntityDetectorConfiguration?': type(EntityDetectorConfigurationSchema).and(
            type('unknown').describe(
              'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
            ),
          ),
        }).describe(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
        'ValidationConfigurations?': type(type(ValidationConfigurationSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of validation configurations that are applied to the profile job.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this job.',
        ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
        'JobSample?': type({
          'Mode?': type(SampleModeSchema).and(
            type('unknown').describe(
              '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
            ),
          ),
          'Size?': type(JobSizeSchema).and(
            type('unknown').describe(
              '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
            ),
          ),
        }).describe(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
      }),
    )
    .output(CreateProfileJobResponseSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      description: 'Lists all of the DataBrew projects that are defined.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListProjectsResponseSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      description: 'Creates a new DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      type({
        DatasetName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of an existing dataset to associate this project with.'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        RecipeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of an existing recipe to associate with the project.'),
        'Sample?': type({
          'Size?': type(SampleSizeSchema).and(
            type('unknown').describe('The number of rows in the sample.'),
          ),
          'Type?': type(SampleTypeSchema).and(
            type('unknown').describe('The way in which DataBrew obtains rows from a dataset.'),
          ),
        }).describe(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this project.',
        ),
      }),
    )
    .output(CreateProjectResponseSchema),
  getRecipes: oc
    .route({
      method: 'GET',
      path: '/recipes',
      description: 'Lists all of the DataBrew recipes that are defined.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'recipeVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListRecipesResponseSchema),
  postRecipes: oc
    .route({
      method: 'POST',
      path: '/recipes',
      description: 'Creates a new DataBrew recipe.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description for the recipe.'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        Steps: type(RecipeStepSchema)
          .array()
          .describe(
            'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this recipe.',
        ),
      }),
    )
    .output(CreateRecipeResponseSchema),
  postRecipeJobs: oc
    .route({
      method: 'POST',
      path: '/recipeJobs',
      description:
        'Creates a new job to transform input data, using steps defined in an existing Glue DataBrew recipe',
      successDescription: 'Success',
    })
    .input(
      type({
        'DatasetName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the dataset that this job processes.'),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
          .describe(
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        'Outputs?': type(type(OutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more artifacts that represent the output from running the job.'),
        'DataCatalogOutputs?': type(type(DataCatalogOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        'DatabaseOutputs?': type(type(DatabaseOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          ),
        'ProjectName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          ),
        'RecipeReference?': type({
          'Name?': type(RecipeNameSchema).and(type('unknown').describe('The name of the recipe.')),
          'RecipeVersion?': type(RecipeVersionSchema).and(
            type('unknown').describe('The identifier for the version for the recipe. '),
          ),
        }).describe('Represents the name and version of a DataBrew recipe.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this job.',
        ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      }),
    )
    .output(CreateRecipeJobResponseSchema),
  getRulesets: oc
    .route({
      method: 'GET',
      path: '/rulesets',
      description:
        'List all rulesets available in the current account or rulesets associated with a specific resource (dataset).',
      successDescription: 'Success',
    })
    .input(
      type({
        'targetArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListRulesetsResponseSchema),
  postRulesets: oc
    .route({
      method: 'POST',
      path: '/rulesets',
      description:
        'Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The description of the ruleset.'),
        TargetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
          ),
        Rules: type(type(RuleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to the ruleset.',
        ),
      }),
    )
    .output(CreateRulesetResponseSchema),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      description: 'Lists the DataBrew schedules that are defined.',
      successDescription: 'Success',
    })
    .input(
      type({
        'jobName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListSchedulesResponseSchema),
  postSchedules: oc
    .route({
      method: 'POST',
      path: '/schedules',
      description:
        'Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals.',
      successDescription: 'Success',
    })
    .input(
      type({
        'JobNames?': type(type(JobNameSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The name or names of one or more jobs to be run.'),
        CronExpression: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this schedule.',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
      }),
    )
    .output(CreateScheduleResponseSchema),
  getDatasetsName: oc
    .route({
      method: 'GET',
      path: '/datasets/{name}',
      description: 'Returns the definition of a specific DataBrew dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeDatasetResponseSchema),
  putDatasetsName: oc
    .route({
      method: 'PUT',
      path: '/datasets/{name}',
      description: 'Modifies the definition of an existing DataBrew dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
      }),
    )
    .output(UpdateDatasetResponseSchema),
  deleteDatasetsName: oc
    .route({
      method: 'DELETE',
      path: '/datasets/{name}',
      description: 'Deletes a dataset from DataBrew.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteDatasetResponseSchema),
  getJobsName: oc
    .route({
      method: 'GET',
      path: '/jobs/{name}',
      description: 'Returns the definition of a specific DataBrew job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      }),
    )
    .output(DescribeJobResponseSchema),
  deleteJobsName: oc
    .route({
      method: 'DELETE',
      path: '/jobs/{name}',
      description: 'Deletes the specified DataBrew job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      }),
    )
    .output(DeleteJobResponseSchema),
  getProjectsName: oc
    .route({
      method: 'GET',
      path: '/projects/{name}',
      description: 'Returns the definition of a specific DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeProjectResponseSchema),
  putProjectsName: oc
    .route({
      method: 'PUT',
      path: '/projects/{name}',
      description: 'Modifies the definition of an existing DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Sample?': type({
          'Size?': type(SampleSizeSchema).and(
            type('unknown').describe('The number of rows in the sample.'),
          ),
          'Type?': type(SampleTypeSchema).and(
            type('unknown').describe('The way in which DataBrew obtains rows from a dataset.'),
          ),
        }).describe(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          ),
      }),
    )
    .output(UpdateProjectResponseSchema),
  deleteProjectsName: oc
    .route({
      method: 'DELETE',
      path: '/projects/{name}',
      description: 'Deletes an existing DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteProjectResponseSchema),
  deleteRecipesNameRecipeVersionRecipeVersion: oc
    .route({
      method: 'DELETE',
      path: '/recipes/{name}/recipeVersion/{recipeVersion}',
      description: 'Deletes a single version of a DataBrew recipe.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        recipeVersion: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      }),
    )
    .output(DeleteRecipeVersionResponseSchema),
  getRulesetsName: oc
    .route({
      method: 'GET',
      path: '/rulesets/{name}',
      description: 'Retrieves detailed information about the ruleset.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeRulesetResponseSchema),
  putRulesetsName: oc
    .route({
      method: 'PUT',
      path: '/rulesets/{name}',
      description: 'Updates specified ruleset.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The description of the ruleset.'),
        Rules: type(type(RuleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          ),
      }),
    )
    .output(UpdateRulesetResponseSchema),
  deleteRulesetsName: oc
    .route({
      method: 'DELETE',
      path: '/rulesets/{name}',
      description: 'Deletes a ruleset.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteRulesetResponseSchema),
  getSchedulesName: oc
    .route({
      method: 'GET',
      path: '/schedules/{name}',
      description: 'Returns the definition of a specific DataBrew schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeScheduleResponseSchema),
  putSchedulesName: oc
    .route({
      method: 'PUT',
      path: '/schedules/{name}',
      description: 'Modifies the definition of an existing DataBrew schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'JobNames?': type(type(JobNameSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('The name or names of one or more jobs to be run for this schedule.'),
        CronExpression: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          ),
      }),
    )
    .output(UpdateScheduleResponseSchema),
  deleteSchedulesName: oc
    .route({
      method: 'DELETE',
      path: '/schedules/{name}',
      description: 'Deletes the specified DataBrew schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteScheduleResponseSchema),
  getJobsNameJobRunRunId: oc
    .route({
      method: 'GET',
      path: '/jobs/{name}/jobRun/{runId}',
      description: 'Represents one run of a DataBrew job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        runId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeJobRunResponseSchema),
  getRecipesName: oc
    .route({
      method: 'GET',
      path: '/recipes/{name}',
      description:
        'Returns the definition of a specific DataBrew recipe corresponding to a particular version.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'recipeVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      }),
    )
    .output(DescribeRecipeResponseSchema),
  putRecipesName: oc
    .route({
      method: 'PUT',
      path: '/recipes/{name}',
      description:
        'Modifies the definition of the <code>LATEST_WORKING</code> version of a DataBrew recipe.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the recipe.'),
        'Steps?': type(RecipeStepSchema)
          .array()
          .describe(
            'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
          ),
      }),
    )
    .output(UpdateRecipeResponseSchema),
  getJobsNameJobRuns: oc
    .route({
      method: 'GET',
      path: '/jobs/{name}/jobRuns',
      description: 'Lists all of the previous runs of a particular DataBrew job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListJobRunsResponseSchema),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      description: 'Lists all of the DataBrew jobs that are defined.',
      successDescription: 'Success',
    })
    .input(
      type({
        'datasetName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'projectName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListJobsResponseSchema),
  getRecipeVersionsName: oc
    .route({
      method: 'GET',
      path: '/recipeVersions#name',
      description:
        'Lists the versions of a particular DataBrew recipe, except for <code>LATEST_WORKING</code>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListRecipeVersionsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Lists all the tags for a DataBrew resource. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        'Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        Tags: type({ '[string]': TagValueSchema }).describe(
          'One or more tags to be assigned to the resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postRecipesNamePublishRecipe: oc
    .route({
      method: 'POST',
      path: '/recipes/{name}/publishRecipe',
      description: 'Publishes a new version of a DataBrew recipe.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the recipe to be published, for this version of the recipe.'),
      }),
    )
    .output(PublishRecipeResponseSchema),
  putProjectsNameSendProjectSessionAction: oc
    .route({
      method: 'PUT',
      path: '/projects/{name}/sendProjectSessionAction',
      description:
        "Performs a recipe step within an interactive DataBrew session that's currently open.",
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Preview?': type('boolean').describe(
          'If true, the result of the recipe step will be returned, but not applied.',
        ),
        'RecipeStep?': type({
          'Action?': type(RecipeActionSchema).and(
            type('unknown').describe('The particular action to be performed in the recipe step.'),
          ),
          'ConditionExpressions?': type(ConditionExpressionListSchema).and(
            type('unknown').describe(
              '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
            ),
          ),
        }).describe('Represents a single step from a DataBrew recipe to be performed.'),
        'StepIndex?': type('number.integer >= 0').describe(
          'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
        ),
        'ClientSessionId?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          ),
        'ViewFrame?': type({
          'StartColumnIndex?': type(StartColumnIndexSchema).and(
            type('unknown').describe(
              'The starting index for the range of columns to return in the view frame.',
            ),
          ),
          'ColumnRange?': type(ColumnRangeSchema).and(
            type('unknown').describe(
              'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
            ),
          ),
          'HiddenColumns?': type(HiddenColumnListSchema).and(
            type('unknown').describe('A list of columns to hide in the view frame.'),
          ),
          'StartRowIndex?': type(StartRowIndexSchema).and(
            type('unknown').describe(
              'The starting index for the range of rows to return in the view frame.',
            ),
          ),
          'RowRange?': type(RowRangeSchema).and(
            type('unknown').describe(
              'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
            ),
          ),
          'Analytics?': type(AnalyticsModeSchema).and(
            type('unknown').describe(
              'Controls if analytics computation is enabled or disabled. Enabled by default.',
            ),
          ),
        }).describe('Represents the data being transformed during an action.'),
      }),
    )
    .output(SendProjectSessionActionResponseSchema),
  postJobsNameStartJobRun: oc
    .route({
      method: 'POST',
      path: '/jobs/{name}/startJobRun',
      description: 'Runs a DataBrew job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      }),
    )
    .output(StartJobRunResponseSchema),
  putProjectsNameStartProjectSession: oc
    .route({
      method: 'PUT',
      path: '/projects/{name}/startProjectSession',
      description:
        'Creates an interactive session, enabling you to manipulate data in a DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'AssumeControl?': type('boolean').describe(
          'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
        ),
      }),
    )
    .output(StartProjectSessionResponseSchema),
  postJobsNameJobRunRunIdStopJobRun: oc
    .route({
      method: 'POST',
      path: '/jobs/{name}/jobRun/{runId}/stopJobRun',
      description: 'Stops a particular run of a job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        runId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(StopJobRunResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes metadata tags from a DataBrew resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putProfileJobsName: oc
    .route({
      method: 'PUT',
      path: '/profileJobs/{name}',
      description: 'Modifies the definition of an existing profile job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        'Configuration?': type({
          'DatasetStatisticsConfiguration?': type(StatisticsConfigurationSchema).and(
            type('unknown').describe(
              'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
            ),
          ),
          'ProfileColumns?': type(ColumnSelectorListSchema).and(
            type('unknown').describe(
              'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
            ),
          ),
          'ColumnStatisticsConfigurations?': type(ColumnStatisticsConfigurationListSchema).and(
            type('unknown').describe(
              'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
            ),
          ),
          'EntityDetectorConfiguration?': type(EntityDetectorConfigurationSchema).and(
            type('unknown').describe(
              'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
            ),
          ),
        }).describe(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of compute nodes that DataBrew can use when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        OutputLocation: type({
          'Bucket?': type(BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
          'Key?': type(KeySchema).and(
            type('unknown').describe('The unique name of the object in the bucket.'),
          ),
          'BucketOwner?': type(BucketOwnerSchema).and(
            type('unknown').describe('The Amazon Web Services account ID of the bucket owner.'),
          ),
        }).describe(
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
        ),
        'ValidationConfigurations?': type(type(ValidationConfigurationSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of validation configurations that are applied to the profile job.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
        'JobSample?': type({
          'Mode?': type(SampleModeSchema).and(
            type('unknown').describe(
              '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
            ),
          ),
          'Size?': type(JobSizeSchema).and(
            type('unknown').describe(
              '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
            ),
          ),
        }).describe(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
      }),
    )
    .output(UpdateProfileJobResponseSchema),
  putRecipeJobsName: oc
    .route({
      method: 'PUT',
      path: '/recipeJobs/{name}',
      description: 'Modifies the definition of an existing DataBrew recipe job.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        'Outputs?': type(type(OutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more artifacts that represent the output from running the job. '),
        'DataCatalogOutputs?': type(type(DataCatalogOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        'DatabaseOutputs?': type(type(DatabaseOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      }),
    )
    .output(UpdateRecipeJobResponseSchema),
}
