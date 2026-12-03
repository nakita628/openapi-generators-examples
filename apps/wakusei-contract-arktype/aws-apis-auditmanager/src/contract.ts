import { oc } from '@orpc/contract'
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
  ControlMappingSourceSchema,
  CreateAssessmentFrameworkControlSetSchema,
  CreateAssessmentFrameworkResponseSchema,
  CreateAssessmentReportResponseSchema,
  CreateAssessmentResponseSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  CreateDelegationRequestSchema,
  DeleteAssessmentFrameworkResponseSchema,
  DeleteAssessmentFrameworkShareResponseSchema,
  DeleteAssessmentReportResponseSchema,
  DeleteAssessmentResponseSchema,
  DeleteControlResponseSchema,
  DeleteResourcesSchema,
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  DisassociateAssessmentReportEvidenceFolderResponseSchema,
  GetAccountStatusResponseSchema,
  GetAssessmentFrameworkResponseSchema,
  GetAssessmentReportUrlResponseSchema,
  GetAssessmentResponseSchema,
  GetChangeLogsResponseSchema,
  GetControlResponseSchema,
  GetDelegationsResponseSchema,
  GetEvidenceByEvidenceFolderResponseSchema,
  GetEvidenceFolderResponseSchema,
  GetEvidenceFoldersByAssessmentControlResponseSchema,
  GetEvidenceFoldersByAssessmentResponseSchema,
  GetEvidenceResponseSchema,
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  GetServicesInScopeResponseSchema,
  GetSettingsResponseSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListAssessmentFrameworkShareRequestsResponseSchema,
  ListAssessmentFrameworksResponseSchema,
  ListAssessmentReportsResponseSchema,
  ListAssessmentsResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
  ListControlsResponseSchema,
  ListKeywordsForDataSourceResponseSchema,
  ListNotificationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ManualEvidenceSchema,
  RegisterAccountResponseSchema,
  RegisterOrganizationAdminAccountResponseSchema,
  RoleSchema,
  S3UrlSchema,
  StartAssessmentFrameworkShareResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UUIDSchema,
  UntagResourceResponseSchema,
  UpdateAssessmentControlResponseSchema,
  UpdateAssessmentControlSetStatusResponseSchema,
  UpdateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentResponseSchema,
  UpdateAssessmentStatusResponseSchema,
  UpdateControlResponseSchema,
  UpdateSettingsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from './components'

export const contract = {
  putAssessmentsAssessmentIdAssociateToAssessmentReport: oc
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
    .output(AssociateAssessmentReportEvidenceFolderResponseSchema),
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReport: oc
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
    .output(BatchAssociateAssessmentReportEvidenceResponseSchema),
  postAssessmentsAssessmentIdDelegations: oc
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
    .output(BatchCreateDelegationByAssessmentResponseSchema),
  putAssessmentsAssessmentIdDelegations: oc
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
    .output(BatchDeleteDelegationByAssessmentResponseSchema),
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport: oc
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
    .output(BatchDisassociateAssessmentReportEvidenceResponseSchema),
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence: oc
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
    .output(BatchImportEvidenceToAssessmentControlResponseSchema),
  getAssessments: oc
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
    .output(ListAssessmentsResponseSchema),
  postAssessments: oc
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
    .output(CreateAssessmentResponseSchema),
  postAssessmentFrameworks: oc
    .route({
      method: 'POST',
      path: '/assessmentFrameworks',
      description: ' Creates a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the new custom framework. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' An optional description for the new custom framework. '),
        'complianceType?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        controlSets: type(type(CreateAssessmentFrameworkControlSetSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The control sets that are associated with the framework. '),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the framework. ',
        ),
      }),
    )
    .output(CreateAssessmentFrameworkResponseSchema),
  postAssessmentsAssessmentIdReports: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
          ),
      }),
    )
    .output(CreateAssessmentReportResponseSchema),
  postControls: oc
    .route({
      method: 'POST',
      path: '/controls',
      description: ' Creates a new custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the control. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the control. '),
        'testingInformation?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The steps to follow to determine if the control is satisfied. '),
        'actionPlanTitle?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The title of the action plan for remediating the control. '),
        'actionPlanInstructions?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
        controlMappingSources: type(type(CreateControlMappingSourceSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The data mapping sources for the control. '),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the control. ',
        ),
      }),
    )
    .output(CreateControlResponseSchema),
  getAssessmentsAssessmentId: oc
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
    .output(GetAssessmentResponseSchema),
  putAssessmentsAssessmentId: oc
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
    .output(UpdateAssessmentResponseSchema),
  deleteAssessmentsAssessmentId: oc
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
    .output(DeleteAssessmentResponseSchema),
  getAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworks/{frameworkId}',
      description: 'Returns a framework from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetAssessmentFrameworkResponseSchema),
  putAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'PUT',
      path: '/assessmentFrameworks/{frameworkId}',
      description: ' Updates a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the framework to be updated. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the updated framework. '),
        'complianceType?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        controlSets: type(type(UpdateAssessmentFrameworkControlSetSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The control sets that are associated with the framework. '),
      }),
    )
    .output(UpdateAssessmentFrameworkResponseSchema),
  deleteAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'DELETE',
      path: '/assessmentFrameworks/{frameworkId}',
      description: ' Deletes a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteAssessmentFrameworkResponseSchema),
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: oc
    .route({
      method: 'DELETE',
      path: '/assessmentFrameworkShareRequests/{requestId}#requestType',
      description: ' Deletes a share request for a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        requestType: type("'SENT' | 'RECEIVED'"),
      }),
    )
    .output(DeleteAssessmentFrameworkShareResponseSchema),
  deleteAssessmentsAssessmentIdReportsAssessmentReportId: oc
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
    .output(DeleteAssessmentReportResponseSchema),
  getControlsControlId: oc
    .route({
      method: 'GET',
      path: '/controls/{controlId}',
      description: ' Returns a control from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetControlResponseSchema),
  putControlsControlId: oc
    .route({
      method: 'PUT',
      path: '/controls/{controlId}',
      description: ' Updates a custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the updated control. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The optional description of the control. '),
        'testingInformation?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The steps that you should follow to determine if the control is met. '),
        'actionPlanTitle?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The title of the action plan for remediating the control. '),
        'actionPlanInstructions?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
        controlMappingSources: type(type(ControlMappingSourceSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The data mapping sources for the control. '),
      }),
    )
    .output(UpdateControlResponseSchema),
  deleteControlsControlId: oc
    .route({
      method: 'DELETE',
      path: '/controls/{controlId}',
      description: ' Deletes a custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteControlResponseSchema),
  postAccountDeregisterAccount: oc
    .route({
      method: 'POST',
      path: '/account/deregisterAccount',
      description:
        '<p> Deregisters an account in Audit Manager. </p> <note> <p>Before you deregister, you can use the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_UpdateSettings.html">UpdateSettings</a> API operation to set your preferred data retention policy. By default, Audit Manager retains your data. If you want to delete your data, you can use the <code>DeregistrationPolicy</code> attribute to request the deletion of your data. </p> <p>For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>. </p> </note>',
      successDescription: 'Success',
    })
    .output(DeregisterAccountResponseSchema),
  postAccountDeregisterOrganizationAdminAccount: oc
    .route({
      method: 'POST',
      path: '/account/deregisterOrganizationAdminAccount',
      description:
        '<p>Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. </p> <p>When you remove a delegated administrator from your Audit Manager settings, you continue to have access to the evidence that you previously collected under that account. This is also the case when you deregister a delegated administrator from Organizations. However, Audit Manager stops collecting and attaching evidence to that delegated administrator account moving forward.</p> <important> <p>Keep in mind the following cleanup task if you use evidence finder:</p> <p>Before you use your management account to remove a delegated administrator, make sure that the current delegated administrator account signs in to Audit Manager and disables evidence finder first. Disabling evidence finder automatically deletes the event data store that was created in their account when they enabled evidence finder. If this task isn’t completed, the event data store remains in their account. In this case, we recommend that the original delegated administrator goes to CloudTrail Lake and manually <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-eds-disable-termination.html">deletes the event data store</a>.</p> <p>This cleanup task is necessary to ensure that you don\'t end up with multiple event data stores. Audit Manager ignores an unused event data store after you remove or change a delegated administrator account. However, the unused event data store continues to incur storage costs from CloudTrail Lake if you don\'t delete it.</p> </important> <p>When you deregister a delegated administrator account for Audit Manager, the data for that account isn’t deleted. If you want to delete resource data for a delegated administrator account, you must perform that task separately before you deregister the account. Either, you can do this in the Audit Manager console. Or, you can use one of the delete API operations that are provided by Audit Manager. </p> <p>To delete your Audit Manager resource data, see the following instructions: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessment.html">DeleteAssessment</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-assessment.html">Deleting an assessment</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFramework.html">DeleteAssessmentFramework</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-custom-framework.html">Deleting a custom framework</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFrameworkShare.html">DeleteAssessmentFrameworkShare</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/deleting-shared-framework-requests.html">Deleting a share request</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentReport.html">DeleteAssessmentReport</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#delete-assessment-report-steps">Deleting an assessment report</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteControl.html">DeleteControl</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-controls.html">Deleting a custom control</a> in the <i>Audit Manager User Guide</i>)</p> </li> </ul> <p>At this time, Audit Manager doesn\'t provide an option to delete evidence for a specific delegated administrator. Instead, when your management account deregisters Audit Manager, we perform a cleanup for the current delegated administrator account at the time of deregistration.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'adminAccountId?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The identifier for the administrator account. '),
      }),
    )
    .output(DeregisterOrganizationAdminAccountResponseSchema),
  putAssessmentsAssessmentIdDisassociateFromAssessmentReport: oc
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
    .output(DisassociateAssessmentReportEvidenceFolderResponseSchema),
  getAccountStatus: oc
    .route({
      method: 'GET',
      path: '/account/status',
      description: ' Returns the registration status of an account in Audit Manager. ',
      successDescription: 'Success',
    })
    .output(GetAccountStatusResponseSchema),
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrl: oc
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
    .output(GetAssessmentReportUrlResponseSchema),
  getAssessmentsAssessmentIdChangelogs: oc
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
    .output(GetChangeLogsResponseSchema),
  getDelegations: oc
    .route({
      method: 'GET',
      path: '/delegations',
      description: ' Returns a list of delegations from an audit owner to a delegate. ',
      successDescription: 'Success',
    })
    .input(
      type({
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
    .output(GetDelegationsResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId:
    oc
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
      .output(GetEvidenceResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence: oc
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
    .output(GetEvidenceByEvidenceFolderResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId: oc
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
    .output(GetEvidenceFolderResponseSchema),
  getAssessmentsAssessmentIdEvidenceFolders: oc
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
    .output(GetEvidenceFoldersByAssessmentResponseSchema),
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId: oc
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
    .output(GetEvidenceFoldersByAssessmentControlResponseSchema),
  getInsights: oc
    .route({
      method: 'GET',
      path: '/insights',
      description: 'Gets the latest analytics data for all your current active assessments. ',
      successDescription: 'Success',
    })
    .output(GetInsightsResponseSchema),
  getInsightsAssessmentsAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/assessments/{assessmentId}',
      description: 'Gets the latest analytics data for a specific active assessment. ',
      successDescription: 'Success',
    })
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetInsightsByAssessmentResponseSchema),
  getAccountOrganizationAdminAccount: oc
    .route({
      method: 'GET',
      path: '/account/organizationAdminAccount',
      description:
        ' Returns the name of the delegated Amazon Web Services administrator account for the organization. ',
      successDescription: 'Success',
    })
    .output(GetOrganizationAdminAccountResponseSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      description:
        'Returns a list of all of the Amazon Web Services that you can choose to include in your assessment. When you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_CreateAssessment.html">create an assessment</a>, specify which of these services you want to include to narrow the assessment\'s <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_Scope.html">scope</a>.',
      successDescription: 'Success',
    })
    .output(GetServicesInScopeResponseSchema),
  getSettingsAttribute: oc
    .route({
      method: 'GET',
      path: '/settings/{attribute}',
      description: ' Returns the settings for the specified Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      type({
        attribute: type(
          "'ALL' | 'IS_AWS_ORG_ENABLED' | 'SNS_TOPIC' | 'DEFAULT_ASSESSMENT_REPORTS_DESTINATION' | 'DEFAULT_PROCESS_OWNERS' | 'EVIDENCE_FINDER_ENABLEMENT' | 'DEREGISTRATION_POLICY'",
        ),
      }),
    )
    .output(GetSettingsResponseSchema),
  getInsightsControlsByAssessmentControlDomainIdAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/controls-by-assessment#controlDomainId&assessmentId',
      description:
        '<p>Lists the latest analytics data for controls within a specific control domain and a specific active assessment.</p> <note> <p>Control insights are listed only if the control belongs to the control domain and assessment that was specified. Moreover, the control must have collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsByAssessment</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        controlDomainId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
    .output(ListAssessmentControlInsightsByControlDomainResponseSchema),
  getAssessmentFrameworkShareRequestsRequestType: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworkShareRequests#requestType',
      description:
        ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        requestType: type("'SENT' | 'RECEIVED'"),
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
    .output(ListAssessmentFrameworkShareRequestsResponseSchema),
  getAssessmentFrameworksFrameworkType: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworks#frameworkType',
      description:
        ' Returns a list of the frameworks that are available in the Audit Manager framework library. ',
      successDescription: 'Success',
    })
    .input(
      type({
        frameworkType: type("'Standard' | 'Custom'"),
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
    .output(ListAssessmentFrameworksResponseSchema),
  getAssessmentReports: oc
    .route({
      method: 'GET',
      path: '/assessmentReports',
      description: ' Returns a list of assessment reports created in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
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
    .output(ListAssessmentReportsResponseSchema),
  getInsightsControlDomains: oc
    .route({
      method: 'GET',
      path: '/insights/control-domains',
      description:
        '<p>Lists the latest analytics data for control domains across all of your active assessments. </p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that control domain.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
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
    .output(ListControlDomainInsightsResponseSchema),
  getInsightsControlDomainsByAssessmentAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/control-domains-by-assessment#assessmentId',
      description:
        '<p>Lists analytics data for control domains within a specified active assessment.</p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that domain.</p> </note>',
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
    .output(ListControlDomainInsightsByAssessmentResponseSchema),
  getInsightsControlsControlDomainId: oc
    .route({
      method: 'GET',
      path: '/insights/controls#controlDomainId',
      description:
        '<p>Lists the latest analytics data for controls within a specific control domain across all active assessments.</p> <note> <p>Control insights are listed only if the control belongs to the control domain that was specified and the control collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsMetadata</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        controlDomainId: type('string')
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
    .output(ListControlInsightsByControlDomainResponseSchema),
  getControlsControlType: oc
    .route({
      method: 'GET',
      path: '/controls#controlType',
      description: ' Returns a list of controls from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        controlType: type("'Standard' | 'Custom'"),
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
    .output(ListControlsResponseSchema),
  getDataSourceKeywordsSource: oc
    .route({
      method: 'GET',
      path: '/dataSourceKeywords#source',
      description:
        ' Returns a list of keywords that are pre-mapped to the specified control data source. ',
      successDescription: 'Success',
    })
    .input(
      type({
        source: type(
          "'AWS_Cloudtrail' | 'AWS_Config' | 'AWS_Security_Hub' | 'AWS_API_Call' | 'MANUAL'",
        ),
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
    .output(ListKeywordsForDataSourceResponseSchema),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      description: ' Returns a list of all Audit Manager notifications. ',
      successDescription: 'Success',
    })
    .input(
      type({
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
    .output(ListNotificationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: ' Returns a list of tags for the specified resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:.*:auditmanager:.*/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: ' Tags the specified resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:.*:auditmanager:.*/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the resource. ',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postAccountRegisterAccount: oc
    .route({
      method: 'POST',
      path: '/account/registerAccount',
      description: ' Enables Audit Manager for the specified Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'kmsKey?': type('string')
          .and(/^arn:.*:kms:.*|DEFAULT/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' The KMS key details. '),
        'delegatedAdminAccount?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The delegated administrator account for Audit Manager. '),
      }),
    )
    .output(RegisterAccountResponseSchema),
  postAccountRegisterOrganizationAdminAccount: oc
    .route({
      method: 'POST',
      path: '/account/registerOrganizationAdminAccount',
      description:
        ' Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        adminAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The identifier for the delegated administrator account. '),
      }),
    )
    .output(RegisterOrganizationAdminAccountResponseSchema),
  postAssessmentFrameworksFrameworkIdShareRequests: oc
    .route({
      method: 'POST',
      path: '/assessmentFrameworks/{frameworkId}/shareRequests',
      description:
        '<p> Creates a share request for a custom framework in Audit Manager. </p> <p>The share request specifies a recipient and notifies them that a custom framework is available. Recipients have 120 days to accept or decline the request. If no action is taken, the share request expires.</p> <p>When you create a share request, Audit Manager stores a snapshot of your custom framework in the US East (N. Virginia) Amazon Web Services Region. Audit Manager also stores a backup of the same snapshot in the US West (Oregon) Amazon Web Services Region.</p> <p>Audit Manager deletes the snapshot and the backup snapshot when one of the following events occurs:</p> <ul> <li> <p>The sender revokes the share request.</p> </li> <li> <p>The recipient declines the share request.</p> </li> <li> <p>The recipient encounters an error and doesn\'t successfully accept the share request.</p> </li> <li> <p>The share request expires before the recipient responds to the request.</p> </li> </ul> <p>When a sender <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/framework-sharing.html#framework-sharing-resend">resends a share request</a>, the snapshot is replaced with an updated version that corresponds with the latest version of the custom framework. </p> <p>When a recipient accepts a share request, the snapshot is replicated into their Amazon Web Services account under the Amazon Web Services Region that was specified in the share request. </p> <important> <p>When you invoke the <code>StartAssessmentFrameworkShare</code> API, you are about to share a custom framework with another Amazon Web Services account. You may not share a custom framework that is derived from a standard framework if the standard framework is designated as not eligible for sharing by Amazon Web Services, unless you have obtained permission to do so from the owner of the standard framework. To learn more about which standard frameworks are eligible for sharing, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/share-custom-framework-concepts-and-terminology.html#eligibility">Framework sharing eligibility</a> in the <i>Audit Manager User Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        destinationAccount: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The Amazon Web Services account of the recipient. '),
        destinationRegion: type('string')
          .and(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
          .describe(' The Amazon Web Services Region of the recipient. '),
        'comment?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(' An optional comment from the sender about the share request. '),
      }),
    )
    .output(StartAssessmentFrameworkShareResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: ' Removes a tag from a resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:.*:auditmanager:.*/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId: oc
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
    .output(UpdateAssessmentControlResponseSchema),
  putAssessmentsAssessmentIdControlSetsControlSetIdStatus: oc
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
    .output(UpdateAssessmentControlSetStatusResponseSchema),
  putAssessmentFrameworkShareRequestsRequestId: oc
    .route({
      method: 'PUT',
      path: '/assessmentFrameworkShareRequests/{requestId}',
      description: ' Updates a share request for a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        requestType: type("'SENT' | 'RECEIVED'").describe(
          'Specifies whether the share request is a sent request or a received request.',
        ),
        action: type("'ACCEPT' | 'DECLINE' | 'REVOKE'").describe(
          'Specifies the update action for the share request.',
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkShareResponseSchema),
  putAssessmentsAssessmentIdStatus: oc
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
    .output(UpdateAssessmentStatusResponseSchema),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      description: ' Updates Audit Manager settings for the current account. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'snsTopic?': type('string')
          .and(/^arn:.*:sns:.*|NONE/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
          ),
        'defaultAssessmentReportsDestination?': type({
          'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
            type('unknown').describe(' The destination type, such as Amazon S3. '),
          ),
          'destination?': type(S3UrlSchema).and(
            type('unknown').describe(' The destination of the assessment report. '),
          ),
        }).describe(
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
        ),
        'defaultProcessOwners?': type(RoleSchema)
          .array()
          .describe(' A list of the default audit owners. '),
        'kmsKey?': type('string')
          .and(/^arn:.*:kms:.*|DEFAULT/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' The KMS key details. '),
        'evidenceFinderEnabled?': type('boolean').describe(
          '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
        ),
        'deregistrationPolicy?': type({
          'deleteResources?': type(DeleteResourcesSchema).and(
            type('unknown').describe(
              '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
            ),
          ),
        }).describe(
          '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
        ),
      }),
    )
    .output(UpdateSettingsResponseSchema),
  postAssessmentReportsIntegrity: oc
    .route({
      method: 'POST',
      path: '/assessmentReports/integrity',
      description: ' Validates the integrity of an assessment report in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      type({
        s3RelativePath: type('string')
          .and(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
          ),
      }),
    )
    .output(ValidateAssessmentReportIntegrityResponseSchema),
}
