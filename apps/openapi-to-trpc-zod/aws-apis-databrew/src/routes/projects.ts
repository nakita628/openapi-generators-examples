import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      z.object({
        nextToken: z.string().min(1).max(2000).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameSendProjectSessionAction: t.procedure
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
    .output(SendProjectSessionActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameStartProjectSession: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
