import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateRecipeJobResponseSchema,
  DataCatalogOutputSchema,
  DatabaseOutputSchema,
  OutputSchema,
  RecipeNameSchema,
  RecipeVersionSchema,
  TagValueSchema,
  UpdateRecipeJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const recipeJobsRouter = t.router({
  postRecipeJobs: t.procedure
    .input(
      v.object({
        DatasetName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the dataset that this job processes.'),
          ),
        ),
        EncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            ),
          ),
        ),
        EncryptionMode: v.optional(
          v.pipe(
            v.picklist(['SSE-KMS', 'SSE-S3']),
            v.description(
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            ),
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
          v.description(
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        LogSubscription: v.optional(
          v.pipe(
            v.picklist(['ENABLE', 'DISABLE']),
            v.description(
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            ),
          ),
        ),
        MaxCapacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        Outputs: v.optional(
          v.pipe(
            v.pipe(v.array(OutputSchema), v.minLength(1)),
            v.description('One or more artifacts that represent the output from running the job.'),
          ),
        ),
        DataCatalogOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
            v.description(
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            ),
          ),
        ),
        DatabaseOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
            v.description(
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
            ),
          ),
        ),
        ProjectName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
            ),
          ),
        ),
        RecipeReference: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  RecipeNameSchema,
                  v.pipe(v.any(), v.description('The name of the recipe.')),
                ]),
                RecipeVersion: v.intersect([
                  RecipeVersionSchema,
                  v.pipe(v.any(), v.description('The identifier for the version for the recipe. ')),
                ]),
              }),
            ),
            v.description('Represents the name and version of a DataBrew recipe.'),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this job.'),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            ),
          ),
        ),
      }),
    )
    .output(CreateRecipeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeJobsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
        EncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            ),
          ),
        ),
        EncryptionMode: v.optional(
          v.pipe(
            v.picklist(['SSE-KMS', 'SSE-S3']),
            v.description(
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            ),
          ),
        ),
        LogSubscription: v.optional(
          v.pipe(
            v.picklist(['ENABLE', 'DISABLE']),
            v.description(
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            ),
          ),
        ),
        MaxCapacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        Outputs: v.optional(
          v.pipe(
            v.pipe(v.array(OutputSchema), v.minLength(1)),
            v.description('One or more artifacts that represent the output from running the job. '),
          ),
        ),
        DataCatalogOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
            v.description(
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            ),
          ),
        ),
        DatabaseOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
            v.description(
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
            ),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateRecipeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
