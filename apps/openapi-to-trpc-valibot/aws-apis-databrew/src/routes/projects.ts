import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameSendProjectSessionAction: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameStartProjectSession: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
