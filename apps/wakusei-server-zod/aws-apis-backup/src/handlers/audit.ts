import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateFrameworkOutputSchema,
  CreateReportPlanOutputSchema,
  DescribeFrameworkOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  FormatListSchema,
  FrameworkControlSchema,
  IntegerSchema,
  ListFrameworksOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  StartReportJobOutputSchema,
  StringListSchema,
  StringSchema,
  UpdateFrameworkOutputSchema,
  UpdateReportPlanOutputSchema,
} from '../components'

export const getAuditFrameworks = os
  .route({
    method: 'GET',
    path: '/audit/frameworks',
    description:
      'Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListFrameworksOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditFrameworks = os
  .route({
    method: 'POST',
    path: '/audit/frameworks',
    description:
      'Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FrameworkName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256)
        .meta({
          description:
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      FrameworkDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'An optional description of the framework with a maximum of 1,024 characters.',
        })
        .exactOptional(),
      FrameworkControls: z
        .array(FrameworkControlSchema)
        .meta({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
      FrameworkTags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateFrameworkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditReportPlans = os
  .route({
    method: 'GET',
    path: '/audit/report-plans',
    description:
      'Returns a list of your report plans. For detailed information about a single report plan, use <code>DescribeReportPlan</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListReportPlansOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditReportPlans = os
  .route({
    method: 'POST',
    path: '/audit/report-plans',
    description:
      '<p>Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it.</p> <p>If you call <code>CreateReportPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256)
        .meta({
          description:
            'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
      ReportPlanDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'An optional description of the report plan with a maximum of 1,024 characters.',
        })
        .exactOptional(),
      ReportDeliveryChannel: z
        .object({
          S3BucketName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The unique name of the S3 bucket that receives your reports.',
                }),
            )
            .exactOptional(),
          S3KeyPrefix: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                }),
            )
            .exactOptional(),
          Formats: z
            .intersection(
              FormatListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        }),
      ReportSetting: z
        .object({
          ReportTemplate: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                }),
            )
            .exactOptional(),
          FrameworkArns: z
            .intersection(
              StringListSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                }),
            )
            .exactOptional(),
          NumberOfFrameworks: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The number of frameworks a report covers.' }),
            )
            .exactOptional(),
          Accounts: z
            .intersection(
              StringListSchema,
              z.any().meta({ description: 'These are the accounts to be included in the report.' }),
            )
            .exactOptional(),
          OrganizationUnits: z
            .intersection(
              StringListSchema,
              z
                .any()
                .meta({
                  description: 'These are the Organizational Units to be included in the report.',
                }),
            )
            .exactOptional(),
          Regions: z
            .intersection(
              StringListSchema,
              z.any().meta({ description: 'These are the Regions to be included in the report.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains detailed information about a report setting.' }),
      ReportPlanTags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
        })
        .exactOptional(),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateReportPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditFrameworksFrameworkName = os
  .route({
    method: 'GET',
    path: '/audit/frameworks/{frameworkName}',
    description: 'Returns the framework details for the specified <code>FrameworkName</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      frameworkName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
    }),
  )
  .output(DescribeFrameworkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuditFrameworksFrameworkName = os
  .route({
    method: 'PUT',
    path: '/audit/frameworks/{frameworkName}',
    description:
      'Updates an existing framework identified by its <code>FrameworkName</code> with the input document in JSON format.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      frameworkName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
      FrameworkDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(1024)
        .meta({
          description: 'An optional description of the framework with a maximum 1,024 characters.',
        })
        .exactOptional(),
      FrameworkControls: z
        .array(FrameworkControlSchema)
        .meta({
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        })
        .exactOptional(),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateFrameworkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuditFrameworksFrameworkName = os
  .route({
    method: 'DELETE',
    path: '/audit/frameworks/{frameworkName}',
    description: 'Deletes the framework specified by a framework name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      frameworkName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditReportPlansReportPlanName = os
  .route({
    method: 'GET',
    path: '/audit/report-plans/{reportPlanName}',
    description:
      'Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
    }),
  )
  .output(DescribeReportPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuditReportPlansReportPlanName = os
  .route({
    method: 'PUT',
    path: '/audit/report-plans/{reportPlanName}',
    description:
      'Updates an existing report plan identified by its <code>ReportPlanName</code> with the input document in JSON format.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
      ReportPlanDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'An optional description of the report plan with a maximum 1,024 characters.',
        })
        .exactOptional(),
      ReportDeliveryChannel: z
        .object({
          S3BucketName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The unique name of the S3 bucket that receives your reports.',
                }),
            )
            .exactOptional(),
          S3KeyPrefix: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                }),
            )
            .exactOptional(),
          Formats: z
            .intersection(
              FormatListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        })
        .exactOptional(),
      ReportSetting: z
        .object({
          ReportTemplate: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                }),
            )
            .exactOptional(),
          FrameworkArns: z
            .intersection(
              StringListSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                }),
            )
            .exactOptional(),
          NumberOfFrameworks: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The number of frameworks a report covers.' }),
            )
            .exactOptional(),
          Accounts: z
            .intersection(
              StringListSchema,
              z.any().meta({ description: 'These are the accounts to be included in the report.' }),
            )
            .exactOptional(),
          OrganizationUnits: z
            .intersection(
              StringListSchema,
              z
                .any()
                .meta({
                  description: 'These are the Organizational Units to be included in the report.',
                }),
            )
            .exactOptional(),
          Regions: z
            .intersection(
              StringListSchema,
              z.any().meta({ description: 'These are the Regions to be included in the report.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains detailed information about a report setting.' })
        .exactOptional(),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateReportPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuditReportPlansReportPlanName = os
  .route({
    method: 'DELETE',
    path: '/audit/report-plans/{reportPlanName}',
    description: 'Deletes the report plan specified by a report plan name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditReportJobsReportJobId = os
  .route({
    method: 'GET',
    path: '/audit/report-jobs/{reportJobId}',
    description:
      'Returns the details associated with creating a report as specified by its <code>ReportJobId</code>.',
    successDescription: 'Success',
  })
  .input(z.object({ reportJobId: z.string() }))
  .output(DescribeReportJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditReportJobs = os
  .route({
    method: 'GET',
    path: '/audit/report-jobs',
    description: 'Returns details about your report jobs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256)
        .exactOptional(),
      CreationBefore: z.iso.datetime({ offset: true }).exactOptional(),
      CreationAfter: z.iso.datetime({ offset: true }).exactOptional(),
      Status: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListReportJobsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditReportJobsReportPlanName = os
  .route({
    method: 'POST',
    path: '/audit/report-jobs/{reportPlanName}',
    description: 'Starts an on-demand report job for the specified report plan.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reportPlanName: z
        .string()
        .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
        .min(1)
        .max(256),
      IdempotencyToken: z
        .string()
        .meta({
          description:
            'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        })
        .exactOptional(),
    }),
  )
  .output(StartReportJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
