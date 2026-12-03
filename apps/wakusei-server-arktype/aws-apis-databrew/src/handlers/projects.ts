import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(CreateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsName = os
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
        .describe('The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.'),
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
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'AssumeControl?': type('boolean').describe(
        'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
      ),
    }),
  )
  .output(StartProjectSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
