import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AppClientSchema,
  AppClientsSchema,
  AssetSchema,
  AssetsSchema,
  DataBundleSchema,
  DataBundlesSchema,
  DatasetSchema,
  DatasetsSchema,
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  LogSchema,
  LogsSchema,
  ModelSchema,
  ModelsSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PlanSchema,
  PlansSchema,
  PostAppClientsSchema,
  PostAssetsSchema,
  PostDatasetsSchema,
  PostDocumentsSchema,
  PostModelsSchema,
  PostOrganizationsSchema,
  PostPaymentMethodsSchema,
  PostPredictionsSchema,
  PostSecretsSchema,
  PostSignUpSchema,
  PostTransitionsSchema,
  PostUsersSchema,
  PostWorkflowsSchema,
  PredictionSchema,
  PredictionsSchema,
  ProfileSchema,
  SecretSchema,
  SecretsSchema,
  SignUpSchema,
  TrainingSchema,
  TrainingsSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionSchema,
  TransitionsSchema,
  UserSchema,
  UsersSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from './components'

export const contract = {
  getAppClients: oc
    .route({ method: 'GET', path: '/appClients', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(AppClientsSchema),
  postAppClients: oc
    .route({ method: 'POST', path: '/appClients', successDescription: '200 response' })
    .input(PostAppClientsSchema)
    .output(AppClientSchema),
  deleteAppClientsAppClientId: oc
    .route({
      method: 'DELETE',
      path: '/appClients/{appClientId}',
      successDescription: '200 response',
    })
    .input(z.object({ appClientId: z.string() }))
    .output(AppClientSchema),
  patchAppClientsAppClientId: oc
    .route({
      method: 'PATCH',
      path: '/appClients/{appClientId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        appClientId: z.string(),
        defaultLoginUrl: z
          .string()
          .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(AppClientSchema),
  getAssets: oc
    .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(AssetsSchema),
  postAssets: oc
    .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
    .input(PostAssetsSchema)
    .output(AssetSchema),
  getAssetsAssetId: oc
    .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(z.object({ assetId: z.string() }))
    .output(AssetSchema),
  deleteAssetsAssetId: oc
    .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(z.object({ assetId: z.string() }))
    .output(AssetSchema),
  patchAssetsAssetId: oc
    .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(
      z.object({
        assetId: z.string(),
        content: z.string().min(1).exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(AssetSchema),
  getDatasets: oc
    .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(DatasetsSchema),
  postDatasets: oc
    .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
    .input(PostDatasetsSchema)
    .output(DatasetSchema),
  getDatasetsDatasetId: oc
    .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema),
  deleteDatasetsDatasetId: oc
    .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema),
  patchDatasetsDatasetId: oc
    .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(
      z.object({
        datasetId: z.string(),
        containsPersonallyIdentifiableInformation: z.boolean().exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        retentionInDays: z.int().min(1).exactOptional(),
      }),
    )
    .output(DatasetSchema),
  getDeploymentEnvironments: oc
    .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(DeploymentEnvironmentsSchema),
  getDeploymentEnvironmentsDeploymentEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/deploymentEnvironments/{deploymentEnvironmentId}',
      successDescription: '200 response',
    })
    .input(z.object({ deploymentEnvironmentId: z.string() }))
    .output(DeploymentEnvironmentSchema),
  getDocuments: oc
    .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
    .input(
      z.object({
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        documentId: z.string().exactOptional(),
        consentId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(DocumentsSchema),
  postDocuments: oc
    .route({ method: 'POST', path: '/documents', successDescription: '200 response' })
    .input(PostDocumentsSchema)
    .output(DocumentSchema),
  deleteDocuments: oc
    .route({ method: 'DELETE', path: '/documents', successDescription: '200 response' })
    .input(
      z.object({
        consentId: z.string().exactOptional(),
        datasetId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(DocumentsSchema),
  getDocumentsDocumentId: oc
    .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(z.object({ documentId: z.string() }))
    .output(DocumentSchema),
  deleteDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{documentId}',
      successDescription: '200 response',
    })
    .input(z.object({ documentId: z.string() }))
    .output(DocumentSchema),
  patchDocumentsDocumentId: oc
    .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(
      z.object({
        documentId: z.string(),
        datasetId: z
          .string()
          .regex(/^las:dataset:[a-f0-9]{32}$/)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        groundTruth: z
          .array(
            z.strictObject({
              label: z
                .string()
                .regex(/^[0-9A-Za-z-_]+$/)
                .min(1)
                .max(36),
              value: z.union([
                z.string().min(0).max(512).nullable(),
                z.boolean().nullable(),
                z.number().nullable(),
                GroundTruthListSchema.nullable(),
              ]),
            }),
          )
          .nullable()
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        retentionInDays: z.int().min(1).exactOptional(),
      }),
    )
    .output(DocumentSchema),
  getLogs: oc
    .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
    .input(
      z.object({
        workflowId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        transitionExecutionId: z.string().exactOptional(),
        transitionId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        workflowExecutionId: z.string().exactOptional(),
      }),
    )
    .output(LogsSchema),
  getLogsLogId: oc
    .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
    .input(z.object({ logId: z.string() }))
    .output(LogSchema),
  getModels: oc
    .route({ method: 'GET', path: '/models', successDescription: '200 response' })
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(ModelsSchema),
  postModels: oc
    .route({ method: 'POST', path: '/models', successDescription: '200 response' })
    .input(PostModelsSchema)
    .output(ModelSchema),
  getModelsModelId: oc
    .route({ method: 'GET', path: '/models/{modelId}', successDescription: '200 response' })
    .input(z.object({ modelId: z.string() }))
    .output(ModelSchema),
  deleteModelsModelId: oc
    .route({ method: 'DELETE', path: '/models/{modelId}', successDescription: '200 response' })
    .input(z.object({ modelId: z.string() }))
    .output(ModelSchema),
  patchModelsModelId: oc
    .route({ method: 'PATCH', path: '/models/{modelId}', successDescription: '200 response' })
    .input(
      z.object({
        modelId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        fieldConfig: z
          .record(
            z.string(),
            z.xor([
              z.object({
                description: z.string().max(4096).nullable().exactOptional(),
                enum: z
                  .array(
                    z
                      .string()
                      .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                      .min(1)
                      .max(512),
                  )
                  .min(1)
                  .max(500)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                maxLength: z.int().min(1).max(512).exactOptional(),
                type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
              z.object({
                fields: z.record(
                  z.string(),
                  z.object({
                    description: z.string().max(4096).nullable().exactOptional(),
                    enum: z
                      .array(
                        z
                          .string()
                          .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                          .min(1)
                          .max(512),
                      )
                      .min(1)
                      .max(500)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    maxLength: z.int().min(1).max(512).exactOptional(),
                    type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                  }),
                ),
                type: z.literal('lines'),
              }),
            ]),
          )
          .exactOptional(),
        height: z.int().min(97).max(1921).exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        postprocessConfig: z
          .xor([
            z.strictObject({ strategy: z.literal('BEST_FIRST') }),
            z.strictObject({
              parameters: z.object({
                collapse: z.boolean().exactOptional(),
                n: z.int().min(1).max(3),
              }),
              strategy: z.literal('BEST_N_PAGES'),
            }),
          ])
          .exactOptional(),
        preprocessConfig: z
          .strictObject({
            autoRotate: z.boolean(),
            imageQuality: z.enum(['LOW', 'HIGH']),
            maxPages: z.int().min(1).max(3),
          })
          .exactOptional(),
        trainingId: z
          .string()
          .regex(/^las:model-training:[a-f0-9]{32}$/)
          .nullable()
          .exactOptional(),
        width: z.int().min(97).max(1921).exactOptional(),
      }),
    )
    .output(ModelSchema),
  getModelsModelIdDataBundles: oc
    .route({
      method: 'GET',
      path: '/models/{modelId}/dataBundles',
      successDescription: '200 response',
    })
    .input(
      z.object({
        modelId: z.string(),
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(DataBundlesSchema),
  postModelsModelIdDataBundles: oc
    .route({
      method: 'POST',
      path: '/models/{modelId}/dataBundles',
      successDescription: '200 response',
    })
    .input(
      z.object({
        modelId: z.string(),
        datasetIds: z
          .array(z.string().regex(/^las:dataset:[a-f0-9]{32}$/))
          .min(1)
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(DataBundleSchema),
  deleteModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'DELETE',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(z.object({ dataBundleId: z.string(), modelId: z.string() }))
    .output(DataBundleSchema),
  patchModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'PATCH',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        dataBundleId: z.string(),
        modelId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(DataBundleSchema),
  getModelsModelIdTrainings: oc
    .route({
      method: 'GET',
      path: '/models/{modelId}/trainings',
      successDescription: '200 response',
    })
    .input(
      z.object({
        modelId: z.string(),
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(TrainingsSchema),
  postModelsModelIdTrainings: oc
    .route({
      method: 'POST',
      path: '/models/{modelId}/trainings',
      successDescription: '200 response',
    })
    .input(
      z.object({
        modelId: z.string(),
        dataBundleIds: z
          .array(z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/))
          .min(1)
          .exactOptional(),
        dataScientistAssistance: z.boolean().exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        instanceType: z.enum(['small-gpu', 'medium-gpu', 'large-gpu']).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        warmStartConfig: z
          .strictObject({ trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/) })
          .exactOptional(),
      }),
    )
    .output(TrainingSchema),
  patchModelsModelIdTrainingsTrainingId: oc
    .route({
      method: 'PATCH',
      path: '/models/{modelId}/trainings/{trainingId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        modelId: z.string(),
        trainingId: z.string(),
        deploymentEnvironmentId: z
          .string()
          .regex(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          )
          .nullable()
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        status: z.literal('cancelled').exactOptional(),
      }),
    )
    .output(TrainingSchema),
  getOrganizations: oc
    .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(OrganizationsSchema),
  postOrganizations: oc
    .route({ method: 'POST', path: '/organizations', successDescription: '200 response' })
    .input(PostOrganizationsSchema)
    .output(OrganizationSchema),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}',
      successDescription: '200 response',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationSchema),
  patchOrganizationsOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        organizationId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        paymentMethodId: z
          .string()
          .regex(/^las:payment-method:[a-f0-9]{32}$/)
          .exactOptional(),
        planId: z
          .string()
          .regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  getPaymentMethods: oc
    .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(PaymentMethodsSchema),
  postPaymentMethods: oc
    .route({ method: 'POST', path: '/paymentMethods', successDescription: '200 response' })
    .input(PostPaymentMethodsSchema)
    .output(PaymentMethodSchema),
  getPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(z.object({ paymentMethodId: z.string() }))
    .output(PaymentMethodSchema),
  deletePaymentMethodsPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(z.object({ paymentMethodId: z.string() }))
    .output(PaymentMethodSchema),
  patchPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        paymentMethodId: z.string(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        stripeSetupIntentSecret: z.string().min(1).exactOptional(),
      }),
    )
    .output(PaymentMethodSchema),
  getPlans: oc
    .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(PlansSchema),
  getPlansPlanId: oc
    .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
    .input(z.object({ planId: z.string() }))
    .output(PlanSchema),
  getPredictions: oc
    .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(PredictionsSchema),
  postPredictions: oc
    .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
    .input(PostPredictionsSchema)
    .output(PredictionSchema),
  getProfilesProfileId: oc
    .route({ method: 'GET', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(z.object({ profileId: z.string() }))
    .output(ProfileSchema),
  patchProfilesProfileId: oc
    .route({ method: 'PATCH', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(z.object({ profileId: z.string() }))
    .output(ProfileSchema),
  getSecrets: oc
    .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(SecretsSchema),
  postSecrets: oc
    .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
    .input(PostSecretsSchema)
    .output(SecretSchema),
  deleteSecretsSecretId: oc
    .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(z.object({ secretId: z.string() }))
    .output(SecretSchema),
  patchSecretsSecretId: oc
    .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(
      z.object({
        secretId: z.string(),
        data: z.object({}).exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(SecretSchema),
  postSignup: oc
    .route({ method: 'POST', path: '/signup', successDescription: '200 response' })
    .input(PostSignUpSchema)
    .output(SignUpSchema),
  getTransitions: oc
    .route({ method: 'GET', path: '/transitions', successDescription: '200 response' })
    .input(
      z.object({
        transitionType: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(TransitionsSchema),
  postTransitions: oc
    .route({ method: 'POST', path: '/transitions', successDescription: '200 response' })
    .input(PostTransitionsSchema)
    .output(TransitionSchema),
  getTransitionsTransitionId: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(z.object({ transitionId: z.string() }))
    .output(TransitionSchema),
  deleteTransitionsTransitionId: oc
    .route({
      method: 'DELETE',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(z.object({ transitionId: z.string() }))
    .output(TransitionSchema),
  patchTransitionsTransitionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        transitionId: z.string(),
        assets: z
          .looseObject({
            jsRemoteComponent: z
              .string()
              .regex(/^las:asset:[a-f0-9]{32}$/)
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                z
                  .string()
                  .regex(/^las:asset:[a-f0-9]{32}$/)
                  .safeParse(value).success,
            ),
          )
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        environment: z.record(z.string(), z.string()).exactOptional(),
        environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
        inputJsonSchema: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        outputJsonSchema: z.object({}).exactOptional(),
        parameters: z
          .union([
            z.strictObject({
              cpu: z.union([z.literal(256), z.literal(512), z.literal(1024)]).exactOptional(),
              environment: z.record(z.string(), z.string()).nullable().exactOptional(),
              environmentSecrets: z
                .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
                .nullable()
                .exactOptional(),
              imageUrl: z.string().exactOptional(),
              memory: z
                .union([
                  z.literal(512),
                  z.literal(1024),
                  z.literal(2048),
                  z.literal(4096),
                  z.literal(8192),
                ])
                .exactOptional(),
              secretId: z
                .string()
                .regex(/^las:secret:[a-f0-9]{32}$/)
                .nullable()
                .exactOptional(),
            }),
            z.strictObject({
              assets: z
                .looseObject({
                  jsRemoteComponent: z
                    .string()
                    .regex(/^las:asset:[a-f0-9]{32}$/)
                    .exactOptional(),
                })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['jsRemoteComponent'].includes(key) ||
                      z
                        .string()
                        .regex(/^las:asset:[a-f0-9]{32}$/)
                        .safeParse(value).success,
                  ),
                )
                .exactOptional(),
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(TransitionSchema),
  getTransitionsTransitionIdExecutions: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}/executions',
      successDescription: '200 response',
    })
    .input(
      z.object({
        transitionId: z.string(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        executionId: z.string().exactOptional(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(TransitionExecutionsSchema),
  postTransitionsTransitionIdExecutions: oc
    .route({
      method: 'POST',
      path: '/transitions/{transitionId}/executions',
      successDescription: '200 response',
    })
    .input(z.object({ transitionId: z.string() }))
    .output(TransitionExecutionSchema),
  getTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(z.object({ transitionId: z.string(), executionId: z.string() }))
    .output(TransitionExecutionSchema),
  patchTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        transitionId: z.string(),
        executionId: z.string(),
        error: z.strictObject({ message: z.string().max(4096) }).exactOptional(),
        output: z.object({}).exactOptional(),
        startTime: z
          .string()
          .regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          )
          .nullable()
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(TransitionExecutionSchema),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: oc
    .route({
      method: 'POST',
      path: '/transitions/{transitionId}/executions/{executionId}/heartbeats',
      successStatus: 204,
      successDescription: '204 response',
    })
    .input(z.object({ transitionId: z.string(), executionId: z.string() }))
    .output(EmptySchema),
  getUsers: oc
    .route({ method: 'GET', path: '/users', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(UsersSchema),
  postUsers: oc
    .route({ method: 'POST', path: '/users', successDescription: '200 response' })
    .input(PostUsersSchema)
    .output(UserSchema),
  getUsersUserId: oc
    .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
    .input(z.object({ userId: z.string() }))
    .output(UserSchema),
  deleteUsersUserId: oc
    .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
    .input(z.object({ userId: z.string() }))
    .output(UserSchema),
  patchUsersUserId: oc
    .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
    .input(
      z.object({
        userId: z.string(),
        avatar: z.string().max(131072).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(UserSchema),
  getWorkflows: oc
    .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(WorkflowsSchema),
  postWorkflows: oc
    .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
    .input(PostWorkflowsSchema)
    .output(WorkflowSchema),
  getWorkflowsWorkflowId: oc
    .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(z.object({ workflowId: z.string() }))
    .output(WorkflowSchema),
  deleteWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}',
      successDescription: '200 response',
    })
    .input(z.object({ workflowId: z.string() }))
    .output(WorkflowSchema),
  patchWorkflowsWorkflowId: oc
    .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(
      z.object({
        workflowId: z.string(),
        completedConfig: z
          .strictObject({
            environment: z.record(z.string(), z.string()).exactOptional(),
            environmentSecrets: z
              .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
              .exactOptional(),
            imageUrl: z.string(),
            secretId: z
              .string()
              .regex(/^las:secret:[a-f0-9]{32}$/)
              .exactOptional(),
          })
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        errorConfig: z
          .strictObject({
            email: z
              .string()
              .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
              .exactOptional(),
            manualRetry: z.boolean().exactOptional(),
          })
          .exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(WorkflowSchema),
  getWorkflowsWorkflowIdExecutions: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}/executions',
      successDescription: '200 response',
    })
    .input(
      z.object({
        workflowId: z.string(),
        fromStartTime: z.string().exactOptional(),
        toStartTime: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(WorkflowExecutionsSchema),
  postWorkflowsWorkflowIdExecutions: oc
    .route({
      method: 'POST',
      path: '/workflows/{workflowId}/executions',
      successDescription: '200 response',
    })
    .input(z.object({ workflowId: z.string(), input: z.object({}) }))
    .output(WorkflowExecutionSchema),
  getWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(z.object({ executionId: z.string(), workflowId: z.string() }))
    .output(WorkflowExecutionSchema),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(z.object({ executionId: z.string(), workflowId: z.string() }))
    .output(WorkflowExecutionSchema),
  patchWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      z.object({
        executionId: z.string(),
        workflowId: z.string(),
        nextTransitionId: z.union([
          z.string().regex(/^las:transition:[a-f0-9]{32}$/),
          z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ]),
      }),
    )
    .output(WorkflowExecutionSchema),
}
