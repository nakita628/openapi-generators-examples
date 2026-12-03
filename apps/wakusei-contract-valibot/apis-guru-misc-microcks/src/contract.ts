import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CounterMapSchema,
  CounterSchema,
  DailyInvocationStatisticSchema,
  ImportJobSchema,
  KeycloakConfigSchema,
  LabelsMapSchema,
  MetadataSchema,
  ParameterConstraintSchema,
  RequestResponsePairSchema,
  ResourceSchema,
  SecretRefSchema,
  SecretSchema,
  ServiceRefSchema,
  ServiceSchema,
  ServiceViewSchema,
  TestCaseResultSchema,
  TestConformanceMetricSchema,
  TestRequestSchema,
  TestResultSchema,
  TestResultSummarySchema,
  UnidirectionalEventSchema,
  WeightedMetricValueSchema,
} from './components'

export const contract = {
  postArtifactUpload: oc
    .route({
      method: 'POST',
      path: '/artifact/upload',
      tags: ['job'],
      summary: 'Upload an artifact',
      description: 'Uploads an artifact to be imported by Microcks.',
      successStatus: 201,
      successDescription: 'Artifact was imported and Service found',
    })
    .input(
      v.object({
        mainArtifact: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  getExport: oc
    .route({
      method: 'GET',
      path: '/export',
      tags: ['mock'],
      summary: 'Export a snapshot',
      description: 'Export a repostiory snapshot with requested services',
      successDescription: 'Snapshot file representing the export of requested services',
    })
    .input(
      v.object({
        serviceIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.file()),
  getFeaturesConfig: oc.route({
    method: 'GET',
    path: '/features/config',
    tags: ['config'],
    summary: 'Get features configuration',
    successDescription: 'Get features configuration',
  }),
  postImport: oc.route({
    method: 'POST',
    path: '/import',
    tags: ['mock'],
    summary: 'Import a snapshot',
    description: 'Import a repository snapshot previsouly exported into Microcks',
    successStatus: 201,
    successDescription: 'Snasphot has been correctly imported',
  }),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      tags: ['job'],
      summary: 'Get ImportJobs',
      description: 'Retrieve a list of ImportJobs',
      successDescription: 'List of found ImportJobs',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.array(ImportJobSchema)),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      tags: ['job'],
      summary: 'Create ImportJob',
      description: 'Create a new ImportJob',
      successStatus: 201,
      successDescription: 'Created ImportJob',
    })
    .input(ImportJobSchema)
    .output(ImportJobSchema),
  getJobsCount: oc
    .route({
      method: 'GET',
      path: '/jobs/count',
      tags: ['job'],
      summary: 'Get the ImportJobs counter',
      successDescription: 'Number of ImportJobs in datastore',
    })
    .output(CounterSchema),
  getJobsId: oc
    .route({
      method: 'GET',
      path: '/jobs/{id}',
      tags: ['job'],
      summary: 'Get ImportJob',
      description: 'Retrieve an ImportJob using its identifier',
      successDescription: 'Found ImportJob',
    })
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema),
  postJobsId: oc
    .route({
      method: 'POST',
      path: '/jobs/{id}',
      tags: ['job'],
      summary: 'Update ImportJob',
      description: 'Update an ImportJob',
      successDescription: 'Updated ImportJob',
    })
    .input(
      v.object({
        id: v.string(),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this ImportJob is active (ie. scheduled for execution)'),
          ),
        ),
        createdDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation date for this ImportJob'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
            ),
          ),
        ),
        frequency: v.optional(v.pipe(v.string(), v.description('Reserved for future usage'))),
        lastImportDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date last import was done'),
          ),
        ),
        lastImportError: v.optional(
          v.pipe(v.string(), v.description('Error message of last import (if any)')),
        ),
        mainArtifact: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag telling if considered as primary or secondary artifact. Default to `true`',
            ),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        name: v.pipe(v.string(), v.description('Unique distinct name of this ImportJob')),
        repositoryDisableSSLValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to disable SSL certificate verification when checking repository',
            ),
          ),
        ),
        repositoryUrl: v.pipe(
          v.string(),
          v.description('URL of mocks and tests repository artifact'),
        ),
        secretRef: v.optional(SecretRefSchema),
        serviceRefs: v.optional(
          v.pipe(
            v.array(ServiceRefSchema),
            v.description('References of Services discovered when checking repository'),
          ),
        ),
      }),
    )
    .output(ImportJobSchema),
  deleteJobsId: oc
    .route({
      method: 'DELETE',
      path: '/jobs/{id}',
      tags: ['job'],
      summary: 'Delete ImportJob',
      description: 'Delete an ImportJob',
      successDescription: 'ImportJob deleted',
    })
    .input(v.object({ id: v.string() })),
  putJobsIdActivate: oc
    .route({
      method: 'PUT',
      path: '/jobs/{id}/activate',
      tags: ['job'],
      summary: 'Activate an ImportJob',
      description: 'Make an ImportJob active, so that it is executed',
      successDescription: 'ImportJob is activated',
    })
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema),
  putJobsIdStart: oc
    .route({
      method: 'PUT',
      path: '/jobs/{id}/start',
      tags: ['job'],
      summary: 'Start an ImportJob',
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
      successDescription: 'Started ImportJob',
    })
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema),
  putJobsIdStop: oc
    .route({
      method: 'PUT',
      path: '/jobs/{id}/stop',
      tags: ['job'],
      summary: 'Stop an ImportJob',
      description:
        "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
      successDescription: 'Stopped ImportJob',
    })
    .input(v.object({ id: v.string() }))
    .output(ImportJobSchema),
  getKeycloakConfig: oc
    .route({
      method: 'GET',
      path: '/keycloak/config',
      tags: ['config'],
      summary: 'Get authentification configuration',
      successDescription: 'Get current configuration',
    })
    .output(KeycloakConfigSchema),
  getMetricsConformanceAggregate: oc
    .route({
      method: 'GET',
      path: '/metrics/conformance/aggregate',
      tags: ['metrics'],
      summary: 'Get aggregation of conformance metrics',
      successDescription: 'Get aggregated coverage metric value',
    })
    .output(v.array(WeightedMetricValueSchema)),
  getMetricsConformanceServiceServiceId: oc
    .route({
      method: 'GET',
      path: '/metrics/conformance/service/{serviceId}',
      tags: ['metrics'],
      summary: 'Get conformance metrics for a Service',
      successDescription: 'Test coverage metric for Service',
    })
    .input(v.object({ serviceId: v.string() }))
    .output(TestConformanceMetricSchema),
  getMetricsInvocationsGlobal: oc
    .route({
      method: 'GET',
      path: '/metrics/invocations/global',
      tags: ['metrics'],
      summary: 'Get aggregated invocation statistics for a day',
      successDescription: 'Aggregated invocation statistics for specified day',
    })
    .input(v.object({ day: v.optional(v.string()) }))
    .output(DailyInvocationStatisticSchema),
  getMetricsInvocationsGlobalLatest: oc
    .route({
      method: 'GET',
      path: '/metrics/invocations/global/latest',
      tags: ['metrics'],
      summary: 'Get aggregated invocations statistics for latest days',
      successDescription:
        'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CounterMapSchema),
  getMetricsInvocationsTop: oc
    .route({
      method: 'GET',
      path: '/metrics/invocations/top',
      tags: ['metrics'],
      summary: 'Get top invocation statistics for a day',
      successDescription: 'Top invocations for a defined day',
    })
    .input(
      v.object({
        day: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(DailyInvocationStatisticSchema)),
  getMetricsInvocationsServiceNameServiceVersion: oc
    .route({
      method: 'GET',
      path: '/metrics/invocations/{serviceName}/{serviceVersion}',
      tags: ['metrics'],
      summary: 'Get invocation statistics for Service',
      successDescription: 'Invocation statistics for service for specified day',
    })
    .input(
      v.object({
        serviceName: v.string(),
        serviceVersion: v.string(),
        day: v.optional(v.string()),
      }),
    )
    .output(DailyInvocationStatisticSchema),
  getMetricsTestsLatest: oc
    .route({
      method: 'GET',
      path: '/metrics/tests/latest',
      tags: ['metrics'],
      summary: 'Get latest tests results',
      successDescription: 'Test results summary for specified <limit> last days.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(TestResultSummarySchema)),
  getResourcesServiceServiceId: oc
    .route({
      method: 'GET',
      path: '/resources/service/{serviceId}',
      summary: 'Get Resources by Service',
      successDescription: 'List the resources attached to a Service or API',
    })
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(ResourceSchema)),
  getResourcesName: oc
    .route({
      method: 'GET',
      path: '/resources/{name}',
      summary: 'Get Resource',
      successDescription: 'Retrieve the resource having this name',
    })
    .input(v.object({ name: v.string() }))
    .output(ResourceSchema),
  getSecrets: oc
    .route({
      method: 'GET',
      path: '/secrets',
      tags: ['config'],
      summary: 'Get Secrets',
      successDescription: 'List of found Secrets',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(SecretSchema)),
  postSecrets: oc
    .route({
      method: 'POST',
      path: '/secrets',
      tags: ['config'],
      summary: 'Create a new Secret',
      successStatus: 201,
      successDescription: 'Created Secret',
    })
    .input(SecretSchema)
    .output(SecretSchema),
  getSecretsCount: oc
    .route({
      method: 'GET',
      path: '/secrets/count',
      tags: ['config'],
      summary: 'Get the Secrets counter',
      successDescription: 'Number of Secrets in datastore',
    })
    .output(CounterSchema),
  getSecretsId: oc
    .route({
      method: 'GET',
      path: '/secrets/{id}',
      tags: ['config'],
      summary: 'Get Secret',
      description: 'Retrieve a Secret',
      successDescription: 'Found Secret',
    })
    .input(v.object({ id: v.string() }))
    .output(SecretSchema),
  putSecretsId: oc
    .route({
      method: 'PUT',
      path: '/secrets/{id}',
      tags: ['config'],
      summary: 'Update Secret',
      description: 'Update a Secret',
      successDescription: 'Updated Secret',
    })
    .input(v.object({ id: v.string() })),
  deleteSecretsId: oc
    .route({
      method: 'DELETE',
      path: '/secrets/{id}',
      tags: ['config'],
      summary: 'Delete Secret',
      description: 'Delete a Secret',
      successDescription: 'Secret has been deleted',
    })
    .input(v.object({ id: v.string() })),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['mock'],
      summary: 'Get Services and APIs',
      successDescription: 'List of found Services',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ServiceSchema),
  getServicesCount: oc
    .route({
      method: 'GET',
      path: '/services/count',
      tags: ['mock'],
      summary: 'Get the Services counter',
      successDescription: 'Number of Services in datastore',
    })
    .output(CounterSchema),
  getServicesLabels: oc
    .route({
      method: 'GET',
      path: '/services/labels',
      tags: ['mock'],
      summary: 'Get the already used labels for Services',
      successDescription:
        'Already used labels: keys are label Keys, values are array of label Values',
    })
    .output(LabelsMapSchema),
  getServicesSearch: oc
    .route({
      method: 'GET',
      path: '/services/search',
      tags: ['mock'],
      summary: 'Search for Services and APIs',
      successDescription: 'List of found Services (filtered according search criteria)',
    })
    .input(v.object({ queryMap: v.record(v.string(), v.string()) }))
    .output(v.array(ServiceSchema)),
  getServicesId: oc
    .route({ method: 'GET', path: '/services/{id}', tags: ['mock'], summary: 'Get Service' })
    .input(
      v.object({
        id: v.string(),
        messages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.union([ServiceSchema, ServiceViewSchema])),
  deleteServicesId: oc
    .route({
      method: 'DELETE',
      path: '/services/{id}',
      tags: ['mock'],
      summary: 'Delete Service',
      description: 'Delete a Service',
      successDescription: 'Service has been deleted',
    })
    .input(v.object({ id: v.string() })),
  putServicesIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/metadata',
      tags: ['mock'],
      summary: 'Update Service Metadata',
      successDescription: 'Service metadata has been updated',
    })
    .input(
      v.object({
        id: v.string(),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Annotations of attached object')),
        ),
        createdOn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Creation date of attached object'),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels put on attached object')),
        ),
        lastUpdate: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Last update of attached object'),
        ),
      }),
    ),
  putServicesIdOperation: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/operation',
      tags: ['mock'],
      summary: 'Override Service Operation',
      successDescription: 'Operation has been updated',
    })
    .input(
      v.object({
        id: v.string(),
        operationName: v.string(),
        defaultDelay: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Default delay in milliseconds to apply to mock responses on this operation',
            ),
          ),
        ),
        dispatcher: v.optional(
          v.pipe(v.string(), v.description('Type of dispatcher to apply for this operation')),
        ),
        dispatcherRules: v.optional(
          v.pipe(v.string(), v.description('Rules of dispatcher for this operation')),
        ),
        parameterConstraints: v.optional(
          v.pipe(
            v.array(ParameterConstraintSchema),
            v.description('Constraints that may apply to incoming parameters on this operation'),
          ),
        ),
      }),
    ),
  postTests: oc
    .route({
      method: 'POST',
      path: '/tests',
      tags: ['test'],
      summary: 'Create a new Test',
      successStatus: 201,
      successDescription:
        'Created TestResult (empty shell cause tests are executed asynchronously)',
    })
    .input(TestRequestSchema)
    .output(TestResultSchema),
  getTestsServiceServiceId: oc
    .route({
      method: 'GET',
      path: '/tests/service/{serviceId}',
      tags: ['test'],
      summary: 'Get TestResults by Service',
      successDescription: 'List of TestResults for the Service having the requested id',
    })
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(TestResultSchema)),
  getTestsServiceServiceIdCount: oc
    .route({
      method: 'GET',
      path: '/tests/service/{serviceId}/count',
      tags: ['test'],
      summary: 'Get the TestResults for Service counter',
      successDescription: 'Number of TestResults for this Service in datastore',
    })
    .input(v.object({ serviceId: v.string() }))
    .output(CounterSchema),
  getTestsId: oc
    .route({
      method: 'GET',
      path: '/tests/{id}',
      tags: ['test'],
      summary: 'Get TestResult',
      successDescription: 'Requested TestResult',
    })
    .input(v.object({ id: v.string() }))
    .output(TestResultSchema),
  getTestsIdEventsTestCaseId: oc
    .route({
      method: 'GET',
      path: '/tests/{id}/events/{testCaseId}',
      tags: ['test'],
      summary: 'Get events for TestCase',
      successDescription: 'List of event messages for this TestCase',
    })
    .input(v.object({ id: v.string(), testCaseId: v.string() }))
    .output(v.array(UnidirectionalEventSchema)),
  getTestsIdMessagesTestCaseId: oc
    .route({
      method: 'GET',
      path: '/tests/{id}/messages/{testCaseId}',
      tags: ['test'],
      summary: 'Get messages for TestCase',
      successDescription: 'List of request and response messages for this TestCase',
    })
    .input(v.object({ id: v.string(), testCaseId: v.string() }))
    .output(v.array(RequestResponsePairSchema)),
  postTestsIdTestCaseResult: oc
    .route({
      method: 'POST',
      path: '/tests/{id}/testCaseResult',
      tags: ['test'],
      summary: 'Report and create a new TestCaseResult',
      description: 'Report a TestCaseResult (typically used by a Test runner)',
      successDescription: 'TestCaseResult is reported',
    })
    .input(
      v.object({
        id: v.string(),
        operationName: v.pipe(
          v.string(),
          v.description('Name of related operation for this TestCase'),
        ),
      }),
    )
    .output(TestCaseResultSchema),
}
