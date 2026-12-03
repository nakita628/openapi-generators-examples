import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnalyticsModeSchema,
  ColumnRangeSchema,
  ConditionExpressionListSchema,
  CreateProjectResponseSchema,
  DeleteProjectResponseSchema,
  DescribeProjectResponseSchema,
  HiddenColumnListSchema,
  ListProjectsResponseSchema,
  RecipeActionSchema,
  RowRangeSchema,
  SampleSizeSchema,
  SampleTypeSchema,
  SendProjectSessionActionResponseSchema,
  StartColumnIndexSchema,
  StartProjectSessionResponseSchema,
  StartRowIndexSchema,
  TagValueSchema,
  UpdateProjectResponseSchema,
} from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    description: 'Lists all of the DataBrew projects that are defined.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    description: 'Creates a new DataBrew project.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DatasetName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of an existing dataset to associate this project with.'),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        ),
      ),
      RecipeName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of an existing recipe to associate with the project.'),
      ),
      Sample: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Size: v.intersect([
                SampleSizeSchema,
                v.pipe(v.any(), v.description('The number of rows in the sample.')),
              ]),
              Type: v.intersect([
                SampleTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The way in which DataBrew obtains rows from a dataset.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          ),
        ),
      ),
      RoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Metadata tags to apply to this project.'),
        ),
      ),
    }),
  )
  .output(CreateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsName = os
  .route({
    method: 'GET',
    path: '/projects/{name}',
    description: 'Returns the definition of a specific DataBrew project.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DescribeProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsName = os
  .route({
    method: 'PUT',
    path: '/projects/{name}',
    description: 'Modifies the definition of an existing DataBrew project.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Sample: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Size: v.intersect([
                SampleSizeSchema,
                v.pipe(v.any(), v.description('The number of rows in the sample.')),
              ]),
              Type: v.intersect([
                SampleTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The way in which DataBrew obtains rows from a dataset.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          ),
        ),
      ),
      RoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
        ),
      ),
    }),
  )
  .output(UpdateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsName = os
  .route({
    method: 'DELETE',
    path: '/projects/{name}',
    description: 'Deletes an existing DataBrew project.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DeleteProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsNameSendProjectSessionAction = os
  .route({
    method: 'PUT',
    path: '/projects/{name}/sendProjectSessionAction',
    description:
      "Performs a recipe step within an interactive DataBrew session that's currently open.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Preview: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, the result of the recipe step will be returned, but not applied.',
          ),
        ),
      ),
      RecipeStep: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Action: v.intersect([
                RecipeActionSchema,
                v.pipe(
                  v.any(),
                  v.description('The particular action to be performed in the recipe step.'),
                ),
              ]),
              ConditionExpressions: v.intersect([
                ConditionExpressionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Represents a single step from a DataBrew recipe to be performed.'),
        ),
      ),
      StepIndex: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
          ),
        ),
      ),
      ClientSessionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          ),
        ),
      ),
      ViewFrame: v.optional(
        v.pipe(
          v.partial(
            v.object({
              StartColumnIndex: v.intersect([
                StartColumnIndexSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The starting index for the range of columns to return in the view frame.',
                  ),
                ),
              ]),
              ColumnRange: v.intersect([
                ColumnRangeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                  ),
                ),
              ]),
              HiddenColumns: v.intersect([
                HiddenColumnListSchema,
                v.pipe(v.any(), v.description('A list of columns to hide in the view frame.')),
              ]),
              StartRowIndex: v.intersect([
                StartRowIndexSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The starting index for the range of rows to return in the view frame.',
                  ),
                ),
              ]),
              RowRange: v.intersect([
                RowRangeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                  ),
                ),
              ]),
              Analytics: v.intersect([
                AnalyticsModeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Controls if analytics computation is enabled or disabled. Enabled by default.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Represents the data being transformed during an action.'),
        ),
      ),
    }),
  )
  .output(SendProjectSessionActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsNameStartProjectSession = os
  .route({
    method: 'PUT',
    path: '/projects/{name}/startProjectSession',
    description:
      'Creates an interactive session, enabling you to manipulate data in a DataBrew project.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      AssumeControl: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
          ),
        ),
      ),
    }),
  )
  .output(StartProjectSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
