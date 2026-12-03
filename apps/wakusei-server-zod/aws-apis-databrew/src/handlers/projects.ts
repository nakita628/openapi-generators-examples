import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().min(1).max(2000).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
  .output(CreateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsName = os
  .route({
    method: 'GET',
    path: '/projects/{name}',
    description: 'Returns the definition of a specific DataBrew project.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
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
  .output(UpdateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsName = os
  .route({
    method: 'DELETE',
    path: '/projects/{name}',
    description: 'Deletes an existing DataBrew project.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(255) }))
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
    z.object({
      name: z.string().min(1).max(255),
      Preview: z
        .boolean()
        .meta({
          description: 'If true, the result of the recipe step will be returned, but not applied.',
        })
        .exactOptional(),
      RecipeStep: z
        .object({
          Action: z
            .intersection(
              RecipeActionSchema,
              z
                .any()
                .meta({ description: 'The particular action to be performed in the recipe step.' }),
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
  .output(StartProjectSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
