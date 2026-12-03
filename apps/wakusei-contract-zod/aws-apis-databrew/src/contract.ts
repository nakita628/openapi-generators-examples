import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z.string().min(1).max(255),
        RecipeVersions: z
          .array(RecipeVersionSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
          }),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        Format: z
          .enum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          })
          .exactOptional(),
        FormatOptions: z
          .object({
            Json: z
              .intersection(
                JsonOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
            Excel: z
              .intersection(
                ExcelOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
            Csv: z
              .intersection(
                CsvOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
          })
          .exactOptional(),
        Input: z
          .object({
            S3InputDefinition: z
              .intersection(
                S3LocationSchema,
                z.any().meta({ description: 'The Amazon S3 location where the data is stored.' }),
              )
              .exactOptional(),
            DataCatalogInputDefinition: z
              .intersection(
                DataCatalogInputDefinitionSchema,
                z.any().meta({ description: 'The Glue Data Catalog parameters for the data.' }),
              )
              .exactOptional(),
            DatabaseInputDefinition: z
              .intersection(
                DatabaseInputDefinitionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection information for dataset input files stored in a database.',
                  }),
              )
              .exactOptional(),
            Metadata: z
              .intersection(
                MetadataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains additional resource information needed for specific datasets.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          }),
        PathOptions: z
          .object({
            LastModifiedDateCondition: z
              .intersection(
                FilterExpressionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                  }),
              )
              .exactOptional(),
            FilesLimit: z
              .intersection(
                FilesLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                  }),
              )
              .exactOptional(),
            Parameters: z
              .intersection(
                PathParametersMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this dataset.' })
          .exactOptional(),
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
      z.object({
        DatasetName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the dataset that this job is to act upon.' }),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(240)
          .meta({
            description:
              'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can use when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        OutputLocation: z
          .object({
            Bucket: z
              .intersection(
                BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(
                KeySchema,
                z.any().meta({ description: 'The unique name of the object in the bucket.' }),
              )
              .exactOptional(),
            BucketOwner: z
              .intersection(
                BucketOwnerSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          }),
        Configuration: z
          .object({
            DatasetStatisticsConfiguration: z
              .intersection(
                StatisticsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                  }),
              )
              .exactOptional(),
            ProfileColumns: z
              .intersection(
                ColumnSelectorListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                  }),
              )
              .exactOptional(),
            ColumnStatisticsConfigurations: z
              .intersection(
                ColumnStatisticsConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                  }),
              )
              .exactOptional(),
            EntityDetectorConfiguration: z
              .intersection(
                EntityDetectorConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
          })
          .exactOptional(),
        ValidationConfigurations: z
          .array(ValidationConfigurationSchema)
          .min(1)
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this job.' })
          .exactOptional(),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
        JobSample: z
          .object({
            Mode: z
              .intersection(
                SampleModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Size: z
              .intersection(
                JobSizeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().min(1).max(2000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        DatasetName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of an existing dataset to associate this project with.' }),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        RecipeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of an existing recipe to associate with the project.' }),
        Sample: z
          .object({
            Size: z
              .intersection(
                SampleSizeSchema,
                z.any().meta({ description: 'The number of rows in the sample.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                SampleTypeSchema,
                z
                  .any()
                  .meta({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this project.' })
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        recipeVersion: z.string().min(1).max(16).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'A description for the recipe.' })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        Steps: z
          .array(RecipeStepSchema)
          .meta({
            description:
              'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this recipe.' })
          .exactOptional(),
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
      z.object({
        DatasetName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the dataset that this job processes.' })
          .exactOptional(),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(240)
          .meta({
            description:
              'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        Outputs: z
          .array(OutputSchema)
          .min(1)
          .meta({
            description: 'One or more artifacts that represent the output from running the job.',
          })
          .exactOptional(),
        DataCatalogOutputs: z
          .array(DataCatalogOutputSchema)
          .min(1)
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          })
          .exactOptional(),
        DatabaseOutputs: z
          .array(DatabaseOutputSchema)
          .min(1)
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          })
          .exactOptional(),
        ProjectName: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          })
          .exactOptional(),
        RecipeReference: z
          .object({
            Name: z
              .intersection(
                RecipeNameSchema,
                z.any().meta({ description: 'The name of the recipe.' }),
              )
              .exactOptional(),
            RecipeVersion: z
              .intersection(
                RecipeVersionSchema,
                z.any().meta({ description: 'The identifier for the version for the recipe. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the name and version of a DataBrew recipe.' })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this job.' })
          .exactOptional(),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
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
      z.object({
        targetArn: z.string().min(20).max(2048).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the ruleset.' })
          .exactOptional(),
        TargetArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
          }),
        Rules: z
          .array(RuleSchema)
          .min(1)
          .meta({
            description:
              'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to the ruleset.' })
          .exactOptional(),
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
      z.object({
        jobName: z.string().min(1).max(240).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        JobNames: z
          .array(JobNameSchema)
          .max(50)
          .meta({ description: 'The name or names of one or more jobs to be run.' })
          .exactOptional(),
        CronExpression: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this schedule.' })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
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
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeDatasetResponseSchema),
  putDatasetsName: oc
    .route({
      method: 'PUT',
      path: '/datasets/{name}',
      description: 'Modifies the definition of an existing DataBrew dataset.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Format: z
          .enum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          })
          .exactOptional(),
        FormatOptions: z
          .object({
            Json: z
              .intersection(
                JsonOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
            Excel: z
              .intersection(
                ExcelOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
            Csv: z
              .intersection(
                CsvOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
          })
          .exactOptional(),
        Input: z
          .object({
            S3InputDefinition: z
              .intersection(
                S3LocationSchema,
                z.any().meta({ description: 'The Amazon S3 location where the data is stored.' }),
              )
              .exactOptional(),
            DataCatalogInputDefinition: z
              .intersection(
                DataCatalogInputDefinitionSchema,
                z.any().meta({ description: 'The Glue Data Catalog parameters for the data.' }),
              )
              .exactOptional(),
            DatabaseInputDefinition: z
              .intersection(
                DatabaseInputDefinitionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection information for dataset input files stored in a database.',
                  }),
              )
              .exactOptional(),
            Metadata: z
              .intersection(
                MetadataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains additional resource information needed for specific datasets.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          }),
        PathOptions: z
          .object({
            LastModifiedDateCondition: z
              .intersection(
                FilterExpressionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                  }),
              )
              .exactOptional(),
            FilesLimit: z
              .intersection(
                FilesLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                  }),
              )
              .exactOptional(),
            Parameters: z
              .intersection(
                PathParametersMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
          })
          .exactOptional(),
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
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteDatasetResponseSchema),
  getJobsName: oc
    .route({
      method: 'GET',
      path: '/jobs/{name}',
      description: 'Returns the definition of a specific DataBrew job.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(240) }))
    .output(DescribeJobResponseSchema),
  deleteJobsName: oc
    .route({
      method: 'DELETE',
      path: '/jobs/{name}',
      description: 'Deletes the specified DataBrew job.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(240) }))
    .output(DeleteJobResponseSchema),
  getProjectsName: oc
    .route({
      method: 'GET',
      path: '/projects/{name}',
      description: 'Returns the definition of a specific DataBrew project.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeProjectResponseSchema),
  putProjectsName: oc
    .route({
      method: 'PUT',
      path: '/projects/{name}',
      description: 'Modifies the definition of an existing DataBrew project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Sample: z
          .object({
            Size: z
              .intersection(
                SampleSizeSchema,
                z.any().meta({ description: 'The number of rows in the sample.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                SampleTypeSchema,
                z
                  .any()
                  .meta({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          }),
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
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteProjectResponseSchema),
  deleteRecipesNameRecipeVersionRecipeVersion: oc
    .route({
      method: 'DELETE',
      path: '/recipes/{name}/recipeVersion/{recipeVersion}',
      description: 'Deletes a single version of a DataBrew recipe.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(255), recipeVersion: z.string().min(1).max(16) }))
    .output(DeleteRecipeVersionResponseSchema),
  getRulesetsName: oc
    .route({
      method: 'GET',
      path: '/rulesets/{name}',
      description: 'Retrieves detailed information about the ruleset.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeRulesetResponseSchema),
  putRulesetsName: oc
    .route({
      method: 'PUT',
      path: '/rulesets/{name}',
      description: 'Updates specified ruleset.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the ruleset.' })
          .exactOptional(),
        Rules: z
          .array(RuleSchema)
          .min(1)
          .meta({
            description:
              'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          }),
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
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteRulesetResponseSchema),
  getSchedulesName: oc
    .route({
      method: 'GET',
      path: '/schedules/{name}',
      description: 'Returns the definition of a specific DataBrew schedule.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeScheduleResponseSchema),
  putSchedulesName: oc
    .route({
      method: 'PUT',
      path: '/schedules/{name}',
      description: 'Modifies the definition of an existing DataBrew schedule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255),
        JobNames: z
          .array(JobNameSchema)
          .max(50)
          .meta({
            description: 'The name or names of one or more jobs to be run for this schedule.',
          })
          .exactOptional(),
        CronExpression: z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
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
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteScheduleResponseSchema),
  getJobsNameJobRunRunId: oc
    .route({
      method: 'GET',
      path: '/jobs/{name}/jobRun/{runId}',
      description: 'Represents one run of a DataBrew job.',
      successDescription: 'Success',
    })
    .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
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
      z.object({
        name: z.string().min(1).max(255),
        recipeVersion: z.string().min(1).max(16).exactOptional(),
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
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'A description of the recipe.' })
          .exactOptional(),
        Steps: z
          .array(RecipeStepSchema)
          .meta({
            description:
              'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string().min(1).max(240),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        datasetName: z.string().min(1).max(255).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        projectName: z.string().min(1).max(255).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        name: z.string().min(1).max(255),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    .input(z.object({ ResourceArn: z.string().min(20).max(2048) }))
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
      z.object({
        ResourceArn: z.string().min(20).max(2048),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'One or more tags to be assigned to the resource.' }),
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
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({
            description:
              'A description of the recipe to be published, for this version of the recipe.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string().min(1).max(255),
        Preview: z
          .boolean()
          .meta({
            description:
              'If true, the result of the recipe step will be returned, but not applied.',
          })
          .exactOptional(),
        RecipeStep: z
          .object({
            Action: z
              .intersection(
                RecipeActionSchema,
                z
                  .any()
                  .meta({
                    description: 'The particular action to be performed in the recipe step.',
                  }),
              )
              .exactOptional(),
            ConditionExpressions: z
              .intersection(
                ConditionExpressionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a single step from a DataBrew recipe to be performed.' })
          .exactOptional(),
        StepIndex: z
          .int()
          .min(0)
          .meta({
            description:
              'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
          })
          .exactOptional(),
        ClientSessionId: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .min(1)
          .max(255)
          .meta({
            description:
              "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          })
          .exactOptional(),
        ViewFrame: z
          .object({
            StartColumnIndex: z
              .intersection(
                StartColumnIndexSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The starting index for the range of columns to return in the view frame.',
                  }),
              )
              .exactOptional(),
            ColumnRange: z
              .intersection(
                ColumnRangeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                  }),
              )
              .exactOptional(),
            HiddenColumns: z
              .intersection(
                HiddenColumnListSchema,
                z.any().meta({ description: 'A list of columns to hide in the view frame.' }),
              )
              .exactOptional(),
            StartRowIndex: z
              .intersection(
                StartRowIndexSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The starting index for the range of rows to return in the view frame.',
                  }),
              )
              .exactOptional(),
            RowRange: z
              .intersection(
                RowRangeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                  }),
              )
              .exactOptional(),
            Analytics: z
              .intersection(
                AnalyticsModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Controls if analytics computation is enabled or disabled. Enabled by default.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the data being transformed during an action.' })
          .exactOptional(),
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
    .input(z.object({ name: z.string().min(1).max(240) }))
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
      z.object({
        name: z.string().min(1).max(255),
        AssumeControl: z
          .boolean()
          .meta({
            description:
              'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
          })
          .exactOptional(),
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
    .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
    .output(StopJobRunResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes metadata tags from a DataBrew resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string().min(20).max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(200),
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
      z.object({
        name: z.string().min(1).max(240),
        Configuration: z
          .object({
            DatasetStatisticsConfiguration: z
              .intersection(
                StatisticsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                  }),
              )
              .exactOptional(),
            ProfileColumns: z
              .intersection(
                ColumnSelectorListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                  }),
              )
              .exactOptional(),
            ColumnStatisticsConfigurations: z
              .intersection(
                ColumnStatisticsConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                  }),
              )
              .exactOptional(),
            EntityDetectorConfiguration: z
              .intersection(
                EntityDetectorConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
          })
          .exactOptional(),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of compute nodes that DataBrew can use when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        OutputLocation: z
          .object({
            Bucket: z
              .intersection(
                BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(
                KeySchema,
                z.any().meta({ description: 'The unique name of the object in the bucket.' }),
              )
              .exactOptional(),
            BucketOwner: z
              .intersection(
                BucketOwnerSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          }),
        ValidationConfigurations: z
          .array(ValidationConfigurationSchema)
          .min(1)
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
        JobSample: z
          .object({
            Mode: z
              .intersection(
                SampleModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Size: z
              .intersection(
                JobSizeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          })
          .exactOptional(),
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
      z.object({
        name: z.string().min(1).max(240),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        Outputs: z
          .array(OutputSchema)
          .min(1)
          .meta({
            description: 'One or more artifacts that represent the output from running the job. ',
          })
          .exactOptional(),
        DataCatalogOutputs: z
          .array(DataCatalogOutputSchema)
          .min(1)
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          })
          .exactOptional(),
        DatabaseOutputs: z
          .array(DatabaseOutputSchema)
          .min(1)
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRecipeJobResponseSchema),
}
