import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AppPkgInfoModificationsSchema,
  AppPkgInfoSchema,
  AppPkgNotificationSchema,
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionLinkListSchema,
  AppPkgSubscriptionSchema,
  CreateAppPkgSchema,
} from './components'

export const contract = {
  getAppPackages: oc
    .route({
      method: 'GET',
      path: '/app_packages',
      tags: ['app-pkgm'],
      summary: 'Queries information relating to on-boarded application packages in the MEO',
      description: 'queries information relating to on-boarded application packages in the MEO',
      successDescription: 'Contains a representation of the application package resource',
    })
    .input(
      type({
        'filter?': type('string'),
        'all_fields?': type('string'),
        'fields?': type('string'),
        'exclude_fields?': type('string'),
        'exclude_default?': type('string'),
      }),
    )
    .output(type(AppPkgInfoSchema).array()),
  postAppPackages: oc
    .route({
      method: 'POST',
      path: '/app_packages',
      tags: ['app-pkgm'],
      summary: 'Create a resource for on-boarding an application package to a MEO',
      description: 'Create a resource for on-boarding an application package to a MEO',
      successStatus: 201,
      successDescription: 'Successful response for resource creation',
    })
    .input(CreateAppPkgSchema)
    .output(type(AppPkgInfoSchema).array()),
  getAppPackagesAppPkgId: oc
    .route({
      method: 'GET',
      path: '/app_packages/{appPkgId}',
      tags: ['app-pkgm'],
      summary: 'Queries the information related to individual application package resources',
      description: 'Queries the information related to individual application package resources',
      successDescription: 'Contains a representation of the application package resource',
    })
    .input(type({ appPkgId: type('string') }))
    .output(AppPkgInfoSchema),
  deleteAppPackagesAppPkgId: oc
    .route({
      method: 'DELETE',
      path: '/app_packages/{appPkgId}',
      tags: ['app-pkgm'],
      summary: 'Deletes an individual application package resources',
      description: 'Deletes an individual application package resources',
      successStatus: 204,
    })
    .input(type({ appPkgId: type('string') })),
  patchAppPackagesAppPkgId: oc
    .route({
      method: 'PATCH',
      path: '/app_packages/{appPkgId}',
      tags: ['app-pkgm'],
      summary: 'Updates the operational state of an individual application package resource',
      description: 'Updates the operational state of an individual application package resources',
      successDescription: 'Shows that the operation has been completed successfully',
    })
    .input(type({ appPkgId: type('string'), operationState: type("'DISABLED' | 'ENABLED'") }))
    .output(AppPkgInfoModificationsSchema),
  getAppPackagesAppPkgIdAppd: oc
    .route({
      method: 'GET',
      path: '/app_packages/{appPkgId}/appd',
      tags: ['app-pkgm'],
      summary:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      successDescription: 'Content of the AppD is returned.',
    })
    .input(
      type({
        appPkgId: type('string'),
        'filter?': type('string'),
        'all_fields?': type('string'),
        'fields?': type('string'),
        'exclude_fields?': type('string'),
        'exclude_default?': type('string'),
      }),
    ),
  getAppPackagesAppPkgIdPackageContent: oc
    .route({
      method: 'GET',
      path: '/app_packages/{appPkgId}/package_content',
      tags: ['app-pkgm'],
      summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      successDescription:
        'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
    })
    .input(type({ appPkgId: type('string') })),
  putAppPackagesAppPkgIdPackageContent: oc
    .route({
      method: 'PUT',
      path: '/app_packages/{appPkgId}/package_content',
      tags: ['app-pkgm'],
      summary: 'Uploads the content of application package.',
      description: 'Uploads the content of application package.',
      successStatus: 202,
      successDescription:
        'The application package has been accepted for uploading, but the processing has not been completed.',
    })
    .input(type({ appPkgId: type('string') })),
  getOnboardedAppPackagesAppDIdAppd: oc
    .route({
      method: 'GET',
      path: '/onboarded_app_packages/{appDId}/appd',
      tags: ['app-pkgm'],
      summary:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      successDescription: 'Content of the AppD is returned.',
    })
    .input(
      type({
        appDId: type('string'),
        'filter?': type('string'),
        'all_fields?': type('string'),
        'fields?': type('string'),
        'exclude_fields?': type('string'),
        'exclude_default?': type('string'),
      }),
    ),
  getOnboardedAppPackagesAppDIdPackageContent: oc
    .route({
      method: 'GET',
      path: '/onboarded_app_packages/{appDId}/package_content',
      tags: ['app-pkgm'],
      summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      successDescription:
        'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
    })
    .input(type({ appDId: type('string') })),
  putOnboardedAppPackagesAppDIdPackageContent: oc
    .route({
      method: 'PUT',
      path: '/onboarded_app_packages/{appDId}/package_content',
      tags: ['app-pkgm'],
      summary: 'Uploads the content of application package.',
      description: 'Uploads the content of application package.',
      successStatus: 202,
      successDescription:
        'The application package has been accepted for uploading, but the processing has not been completed.',
    })
    .input(type({ appDId: type('string') })),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['app-pkgm'],
      summary:
        'used to retrieve the information of subscriptions to individual application package resource in MEO',
      description:
        'used to retrieve the information of subscriptions to individual application package resource in MEO package',
      successDescription: 'List of zero or more subscriptions',
    })
    .output(AppPkgSubscriptionLinkListSchema),
  postSubscriptions: oc
    .route({
      method: 'POST',
      path: '/subscriptions',
      tags: ['app-pkgm'],
      summary: 'Subscribe to notifications about on-boarding an application package',
      description: 'Subscribe to notifications about on-boarding an application package',
      successStatus: 201,
      successDescription: 'Successful response for created subscription',
    })
    .input(AppPkgSubscriptionSchema)
    .output(AppPkgSubscriptionInfoSchema),
  getSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}',
      tags: ['app-pkgm'],
      summary:
        'Used to represent an individual subscription to notifications about application package changes.',
      description:
        'Used to represent an individual subscription to notifications about application package changes.',
      successDescription: 'Representation of the resource.',
    })
    .input(type({ subscriptionId: type('string') }))
    .output(AppPkgSubscriptionInfoSchema),
  deleteSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{subscriptionId}',
      tags: ['app-pkgm'],
      summary:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      description:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      successStatus: 204,
    })
    .input(type({ subscriptionId: type('string') })),
  postUserDefinedNotification: oc
    .route({
      method: 'POST',
      path: '/user_defined_notification',
      tags: ['app-pkgm-notifications'],
      summary: 'Registers a notification endpoint to notify application package operations',
      description: 'Registers a notification endpoint to notify application package operations',
      successStatus: 204,
    })
    .input(AppPkgNotificationSchema),
}
