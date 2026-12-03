import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolRouter } from './x-amz-target-aws-cognito-identity-service-create-identity-pool'
import { XAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesRouter } from './x-amz-target-aws-cognito-identity-service-delete-identities'
import { XAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolRouter } from './x-amz-target-aws-cognito-identity-service-delete-identity-pool'
import { XAmzTargetAWSCognitoIdentityServiceDescribeIdentityRouter } from './x-amz-target-aws-cognito-identity-service-describe-identity'
import { XAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolRouter } from './x-amz-target-aws-cognito-identity-service-describe-identity-pool'
import { XAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityRouter } from './x-amz-target-aws-cognito-identity-service-get-credentials-for-identity'
import { XAmzTargetAWSCognitoIdentityServiceGetIdRouter } from './x-amz-target-aws-cognito-identity-service-get-id'
import { XAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesRouter } from './x-amz-target-aws-cognito-identity-service-get-identity-pool-roles'
import { XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenRouter } from './x-amz-target-aws-cognito-identity-service-get-open-id-token'
import { XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityRouter } from './x-amz-target-aws-cognito-identity-service-get-open-id-token-for-developer-identity'
import { XAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapRouter } from './x-amz-target-aws-cognito-identity-service-get-principal-tag-attribute-map'
import { XAmzTargetAWSCognitoIdentityServiceListIdentitiesRouter } from './x-amz-target-aws-cognito-identity-service-list-identities'
import { XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter } from './x-amz-target-aws-cognito-identity-service-list-identity-pools'
import { XAmzTargetAWSCognitoIdentityServiceListTagsForResourceRouter } from './x-amz-target-aws-cognito-identity-service-list-tags-for-resource'
import { XAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityRouter } from './x-amz-target-aws-cognito-identity-service-lookup-developer-identity'
import { XAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesRouter } from './x-amz-target-aws-cognito-identity-service-merge-developer-identities'
import { XAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesRouter } from './x-amz-target-aws-cognito-identity-service-set-identity-pool-roles'
import { XAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapRouter } from './x-amz-target-aws-cognito-identity-service-set-principal-tag-attribute-map'
import { XAmzTargetAWSCognitoIdentityServiceTagResourceRouter } from './x-amz-target-aws-cognito-identity-service-tag-resource'
import { XAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityRouter } from './x-amz-target-aws-cognito-identity-service-unlink-developer-identity'
import { XAmzTargetAWSCognitoIdentityServiceUnlinkIdentityRouter } from './x-amz-target-aws-cognito-identity-service-unlink-identity'
import { XAmzTargetAWSCognitoIdentityServiceUntagResourceRouter } from './x-amz-target-aws-cognito-identity-service-untag-resource'
import { XAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolRouter } from './x-amz-target-aws-cognito-identity-service-update-identity-pool'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSCognitoIdentityServiceCreateIdentityPool:
    XAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolRouter,
  XAmzTargetAWSCognitoIdentityServiceDeleteIdentities:
    XAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesRouter,
  XAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool:
    XAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolRouter,
  XAmzTargetAWSCognitoIdentityServiceDescribeIdentity:
    XAmzTargetAWSCognitoIdentityServiceDescribeIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool:
    XAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolRouter,
  XAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity:
    XAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceGetId: XAmzTargetAWSCognitoIdentityServiceGetIdRouter,
  XAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles:
    XAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesRouter,
  XAmzTargetAWSCognitoIdentityServiceGetOpenIdToken:
    XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenRouter,
  XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity:
    XAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap:
    XAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapRouter,
  XAmzTargetAWSCognitoIdentityServiceListIdentities:
    XAmzTargetAWSCognitoIdentityServiceListIdentitiesRouter,
  XAmzTargetAWSCognitoIdentityServiceListIdentityPools:
    XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter,
  XAmzTargetAWSCognitoIdentityServiceListTagsForResource:
    XAmzTargetAWSCognitoIdentityServiceListTagsForResourceRouter,
  XAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentity:
    XAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentities:
    XAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesRouter,
  XAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles:
    XAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesRouter,
  XAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap:
    XAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapRouter,
  XAmzTargetAWSCognitoIdentityServiceTagResource:
    XAmzTargetAWSCognitoIdentityServiceTagResourceRouter,
  XAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity:
    XAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceUnlinkIdentity:
    XAmzTargetAWSCognitoIdentityServiceUnlinkIdentityRouter,
  XAmzTargetAWSCognitoIdentityServiceUntagResource:
    XAmzTargetAWSCognitoIdentityServiceUntagResourceRouter,
  XAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool:
    XAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolRouter,
})
