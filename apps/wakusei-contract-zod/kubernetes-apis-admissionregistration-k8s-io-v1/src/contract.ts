import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from './components'

export const contract = {
  getApisAdmissionregistrationK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/',
      tags: ['admissionregistration_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema),
  postApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'create a MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
  deleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified MutatingAdmissionPolicy',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
  putApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified MutatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema),
  getApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema),
  postApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'create a MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema),
  deleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified MutatingAdmissionPolicyBinding',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema),
  putApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema),
  deleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified MutatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema),
  getApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema),
  postApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'create a MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema),
  deleteApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified MutatingWebhookConfiguration',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema),
  putApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema),
  deleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified MutatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema),
  getApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema),
  postApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'create a ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  deleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified ValidatingAdmissionPolicy',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
      tags: ['admissionregistration_v1'],
      description: 'read status of the specified ValidatingAdmissionPolicy',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
      tags: ['admissionregistration_v1'],
      description: 'replace status of the specified ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
      tags: ['admissionregistration_v1'],
      description: 'partially update status of the specified ValidatingAdmissionPolicy',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema),
  getApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema),
  postApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'create a ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema),
  deleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified ValidatingAdmissionPolicyBinding',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema),
  putApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema),
  deleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified ValidatingAdmissionPolicyBinding',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema),
  getApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema),
  postApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations: oc
    .route({
      method: 'POST',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'create a ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema),
  deleteApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description: 'delete collection of ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'read the specified ValidatingWebhookConfiguration',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema),
  putApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName: oc
    .route({
      method: 'PUT',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'replace the specified ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema),
  deleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName: oc
    .route({
      method: 'DELETE',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'delete a ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName: oc
    .route({
      method: 'PATCH',
      path: '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description: 'partially update the specified ValidatingWebhookConfiguration',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
    })
    .input(
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName: oc
    .route({
      method: 'GET',
      path: '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/{name}',
      tags: ['admissionregistration_v1'],
      description:
        "watch changes to an object of kind ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
    })
    .input(
      z.object({
        name: z.string(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
