import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AWSAccountsSchema,
  AWSServicesSchema,
  AssessmentReportDestinationTypeSchema,
  AssociateAssessmentReportEvidenceFolderResponseSchema,
  BatchAssociateAssessmentReportEvidenceResponseSchema,
  BatchCreateDelegationByAssessmentResponseSchema,
  BatchDeleteDelegationByAssessmentResponseSchema,
  BatchDisassociateAssessmentReportEvidenceResponseSchema,
  BatchImportEvidenceToAssessmentControlResponseSchema,
  CreateAssessmentReportResponseSchema,
  CreateAssessmentResponseSchema,
  CreateDelegationRequestSchema,
  DeleteAssessmentReportResponseSchema,
  DeleteAssessmentResponseSchema,
  DisassociateAssessmentReportEvidenceFolderResponseSchema,
  GetAssessmentReportUrlResponseSchema,
  GetAssessmentResponseSchema,
  GetChangeLogsResponseSchema,
  GetEvidenceByEvidenceFolderResponseSchema,
  GetEvidenceFolderResponseSchema,
  GetEvidenceFoldersByAssessmentControlResponseSchema,
  GetEvidenceFoldersByAssessmentResponseSchema,
  GetEvidenceResponseSchema,
  ListAssessmentsResponseSchema,
  ManualEvidenceSchema,
  RoleSchema,
  S3UrlSchema,
  TagValueSchema,
  UUIDSchema,
  UpdateAssessmentControlResponseSchema,
  UpdateAssessmentControlSetStatusResponseSchema,
  UpdateAssessmentResponseSchema,
  UpdateAssessmentStatusResponseSchema,
} from '../components'

export const putAssessmentsAssessmentIdAssociateToAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/associateToAssessmentReport',
    description:
      ' Associates an evidence folder to an assessment report in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the folder that the evidence is stored in. '),
    }),
  )
  .output(AssociateAssessmentReportEvidenceFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdBatchAssociateToAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
    description:
      ' Associates a list of evidence to an assessment report in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the folder that the evidence is stored in. '),
      evidenceIds: type(type(UUIDSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(' The list of evidence identifiers. '),
    }),
  )
  .output(BatchAssociateAssessmentReportEvidenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdDelegations = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/delegations',
    description: ' Creates a batch of delegations for an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      createDelegationRequests: type(type(CreateDelegationRequestSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(' The API request to batch create delegations in Audit Manager. '),
    }),
  )
  .output(BatchCreateDelegationByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdDelegations = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/delegations',
    description: ' Deletes a batch of delegations for an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      delegationIds: type(type(UUIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(' The identifiers for the delegations. '),
    }),
  )
  .output(BatchDeleteDelegationByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
    description: ' Disassociates a list of evidence from an assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the folder that the evidence is stored in. '),
      evidenceIds: type(type(UUIDSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(' The list of evidence identifiers. '),
    }),
  )
  .output(BatchDisassociateAssessmentReportEvidenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
    description:
      '<p>Uploads one or more pieces of evidence to a control in an Audit Manager assessment. You can upload manual evidence from any Amazon Simple Storage Service (Amazon S3) bucket by specifying the S3 URI of the evidence. </p> <p>You must upload manual evidence to your S3 bucket before you can upload it to your assessment. For instructions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateBucket.html">CreateBucket</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html">PutObject</a> in the <i>Amazon Simple Storage Service API Reference.</i> </p> <p>The following restrictions apply to this action:</p> <ul> <li> <p>Maximum size of an individual evidence file: 100 MB</p> </li> <li> <p>Number of daily manual evidence uploads per control: 100</p> </li> <li> <p>Supported file formats: See <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/upload-evidence.html#supported-manual-evidence-files">Supported file types for manual evidence</a> in the <i>Audit Manager User Guide</i> </p> </li> </ul> <p>For more information about Audit Manager service restrictions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/service-quotas.html">Quotas and restrictions for Audit Manager</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      manualEvidence: type(type(ManualEvidenceSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(' The list of manual evidence objects. '),
    }),
  )
  .output(BatchImportEvidenceToAssessmentControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessments = os
  .route({
    method: 'GET',
    path: '/assessments',
    description: ' Returns a list of current and past assessments from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'status?': type("'ACTIVE' | 'INACTIVE'"),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(ListAssessmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessments = os
  .route({
    method: 'POST',
    path: '/assessments',
    description: ' Creates an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the assessment to be created. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The optional description of the assessment to be created. '),
      assessmentReportsDestination: type({
        'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
          type('unknown').describe(' The destination type, such as Amazon S3. '),
        ),
        'destination?': type(S3UrlSchema).and(
          type('unknown').describe(' The destination of the assessment report. '),
        ),
      }).describe(
        ' The location where Audit Manager saves assessment reports for the given assessment. ',
      ),
      scope: type({
        'awsAccounts?': type(AWSAccountsSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
          ),
        ),
        'awsServices?': type(AWSServicesSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services services that are included in the scope of the assessment. ',
          ),
        ),
      }).describe(
        ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      ),
      roles: type(RoleSchema).array().describe(' The list of roles for the assessment. '),
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the framework that the assessment will be created from. '),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags that are associated with the assessment. ',
      ),
    }),
  )
  .output(CreateAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdReports = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/reports',
    description: ' Creates an assessment report for the specified assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      name: type('string')
        .and(/^[a-zA-Z0-9-_\.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the new assessment report. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the assessment report. '),
      'queryStatement?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
        ),
    }),
  )
  .output(CreateAssessmentReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}',
    description: 'Returns an assessment from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(GetAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentId = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}',
    description: ' Edits an Audit Manager assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'assessmentName?': type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the assessment to be updated. '),
      'assessmentDescription?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the assessment. '),
      scope: type({
        'awsAccounts?': type(AWSAccountsSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
          ),
        ),
        'awsServices?': type(AWSServicesSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services services that are included in the scope of the assessment. ',
          ),
        ),
      }).describe(
        ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      ),
      'assessmentReportsDestination?': type({
        'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
          type('unknown').describe(' The destination type, such as Amazon S3. '),
        ),
        'destination?': type(S3UrlSchema).and(
          type('unknown').describe(' The destination of the assessment report. '),
        ),
      }).describe(
        ' The location where Audit Manager saves assessment reports for the given assessment. ',
      ),
      'roles?': type(RoleSchema).array().describe(' The list of roles for the assessment. '),
    }),
  )
  .output(UpdateAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssessmentsAssessmentId = os
  .route({
    method: 'DELETE',
    path: '/assessments/{assessmentId}',
    description: ' Deletes an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(DeleteAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssessmentsAssessmentIdReportsAssessmentReportId = os
  .route({
    method: 'DELETE',
    path: '/assessments/{assessmentId}/reports/{assessmentReportId}',
    description:
      '<p>Deletes an assessment report in Audit Manager. </p> <p>When you run the <code>DeleteAssessmentReport</code> operation, Audit Manager attempts to delete the following data:</p> <ol> <li> <p>The specified assessment report that’s stored in your S3 bucket</p> </li> <li> <p>The associated metadata that’s stored in Audit Manager</p> </li> </ol> <p>If Audit Manager can’t access the assessment report in your S3 bucket, the report isn’t deleted. In this event, the <code>DeleteAssessmentReport</code> operation doesn’t fail. Instead, it proceeds to delete the associated metadata only. You must then delete the assessment report from the S3 bucket yourself. </p> <p>This scenario happens when Audit Manager receives a <code>403 (Forbidden)</code> or <code>404 (Not Found)</code> error from Amazon S3. To avoid this, make sure that your S3 bucket is available, and that you configured the correct permissions for Audit Manager to delete resources in your S3 bucket. For an example permissions policy that you can use, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/security_iam_id-based-policy-examples.html#full-administrator-access-assessment-report-destination">Assessment report destination permissions</a> in the <i>Audit Manager User Guide</i>. For information about the issues that could cause a <code>403 (Forbidden)</code> or <code>404 (Not Found</code>) error from Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html#ErrorCodeList">List of Error Codes</a> in the <i>Amazon Simple Storage Service API Reference</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      assessmentReportId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(DeleteAssessmentReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdDisassociateFromAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/disassociateFromAssessmentReport',
    description:
      ' Disassociates an evidence folder from the specified assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The unique identifier for the folder that the evidence is stored in. '),
    }),
  )
  .output(DisassociateAssessmentReportEvidenceFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdReportsAssessmentReportIdUrl = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
    description: ' Returns the URL of an assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentReportId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(GetAssessmentReportUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdChangelogs = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/changelogs',
    description: ' Returns a list of changelogs from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'controlSetId?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      'controlId?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(GetChangeLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId =
  os
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
      description: ' Returns evidence from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetEvidenceResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence =
  os
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
      description: ' Returns all evidence from a specified evidence folder in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Max results in the page.'),
      }),
    )
    .output(GetEvidenceByEvidenceFolderResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
    description: ' Returns an evidence folder from the specified assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    }),
  )
  .output(GetEvidenceFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdEvidenceFolders = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/evidenceFolders',
    description: ' Returns the evidence folders from a specified assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(GetEvidenceFoldersByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
    description:
      ' Returns a list of evidence folders that are associated with a specified control in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(GetEvidenceFoldersByAssessmentControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
    description: ' Updates a control within an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'controlStatus?': type("'UNDER_REVIEW' | 'REVIEWED' | 'INACTIVE'").describe(
        ' The status of the control. ',
      ),
      'commentBody?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(' The comment body text for the control. '),
    }),
  )
  .output(UpdateAssessmentControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdControlSetsControlSetIdStatus = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
    description: ' Updates the status of a control set in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      status: type("'ACTIVE' | 'UNDER_REVIEW' | 'REVIEWED'").describe(
        " The status of the control set that's being updated. ",
      ),
      comment: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe(" The comment that's related to the status update. "),
    }),
  )
  .output(UpdateAssessmentControlSetStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdStatus = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/status',
    description: ' Updates the status of an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      status: type("'ACTIVE' | 'INACTIVE'").describe(' The current status of the assessment. '),
    }),
  )
  .output(UpdateAssessmentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
