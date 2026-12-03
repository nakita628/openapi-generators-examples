import { initTRPC } from '@trpc/server'
import { XAmzTargetTrentServiceCancelKeyDeletionRouter } from './x-amz-target-trent-service-cancel-key-deletion'
import { XAmzTargetTrentServiceConnectCustomKeyStoreRouter } from './x-amz-target-trent-service-connect-custom-key-store'
import { XAmzTargetTrentServiceCreateAliasRouter } from './x-amz-target-trent-service-create-alias'
import { XAmzTargetTrentServiceCreateCustomKeyStoreRouter } from './x-amz-target-trent-service-create-custom-key-store'
import { XAmzTargetTrentServiceCreateGrantRouter } from './x-amz-target-trent-service-create-grant'
import { XAmzTargetTrentServiceCreateKeyRouter } from './x-amz-target-trent-service-create-key'
import { XAmzTargetTrentServiceDecryptRouter } from './x-amz-target-trent-service-decrypt'
import { XAmzTargetTrentServiceDeleteAliasRouter } from './x-amz-target-trent-service-delete-alias'
import { XAmzTargetTrentServiceDeleteCustomKeyStoreRouter } from './x-amz-target-trent-service-delete-custom-key-store'
import { XAmzTargetTrentServiceDeleteImportedKeyMaterialRouter } from './x-amz-target-trent-service-delete-imported-key-material'
import { XAmzTargetTrentServiceDescribeCustomKeyStoresRouter } from './x-amz-target-trent-service-describe-custom-key-stores'
import { XAmzTargetTrentServiceDescribeKeyRouter } from './x-amz-target-trent-service-describe-key'
import { XAmzTargetTrentServiceDisableKeyRouter } from './x-amz-target-trent-service-disable-key'
import { XAmzTargetTrentServiceDisableKeyRotationRouter } from './x-amz-target-trent-service-disable-key-rotation'
import { XAmzTargetTrentServiceDisconnectCustomKeyStoreRouter } from './x-amz-target-trent-service-disconnect-custom-key-store'
import { XAmzTargetTrentServiceEnableKeyRouter } from './x-amz-target-trent-service-enable-key'
import { XAmzTargetTrentServiceEnableKeyRotationRouter } from './x-amz-target-trent-service-enable-key-rotation'
import { XAmzTargetTrentServiceEncryptRouter } from './x-amz-target-trent-service-encrypt'
import { XAmzTargetTrentServiceGenerateDataKeyRouter } from './x-amz-target-trent-service-generate-data-key'
import { XAmzTargetTrentServiceGenerateDataKeyPairRouter } from './x-amz-target-trent-service-generate-data-key-pair'
import { XAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextRouter } from './x-amz-target-trent-service-generate-data-key-pair-without-plaintext'
import { XAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextRouter } from './x-amz-target-trent-service-generate-data-key-without-plaintext'
import { XAmzTargetTrentServiceGenerateMacRouter } from './x-amz-target-trent-service-generate-mac'
import { XAmzTargetTrentServiceGenerateRandomRouter } from './x-amz-target-trent-service-generate-random'
import { XAmzTargetTrentServiceGetKeyPolicyRouter } from './x-amz-target-trent-service-get-key-policy'
import { XAmzTargetTrentServiceGetKeyRotationStatusRouter } from './x-amz-target-trent-service-get-key-rotation-status'
import { XAmzTargetTrentServiceGetParametersForImportRouter } from './x-amz-target-trent-service-get-parameters-for-import'
import { XAmzTargetTrentServiceGetPublicKeyRouter } from './x-amz-target-trent-service-get-public-key'
import { XAmzTargetTrentServiceImportKeyMaterialRouter } from './x-amz-target-trent-service-import-key-material'
import { XAmzTargetTrentServiceListAliasesRouter } from './x-amz-target-trent-service-list-aliases'
import { XAmzTargetTrentServiceListGrantsRouter } from './x-amz-target-trent-service-list-grants'
import { XAmzTargetTrentServiceListKeyPoliciesRouter } from './x-amz-target-trent-service-list-key-policies'
import { XAmzTargetTrentServiceListKeysRouter } from './x-amz-target-trent-service-list-keys'
import { XAmzTargetTrentServiceListResourceTagsRouter } from './x-amz-target-trent-service-list-resource-tags'
import { XAmzTargetTrentServiceListRetirableGrantsRouter } from './x-amz-target-trent-service-list-retirable-grants'
import { XAmzTargetTrentServicePutKeyPolicyRouter } from './x-amz-target-trent-service-put-key-policy'
import { XAmzTargetTrentServiceReEncryptRouter } from './x-amz-target-trent-service-re-encrypt'
import { XAmzTargetTrentServiceReplicateKeyRouter } from './x-amz-target-trent-service-replicate-key'
import { XAmzTargetTrentServiceRetireGrantRouter } from './x-amz-target-trent-service-retire-grant'
import { XAmzTargetTrentServiceRevokeGrantRouter } from './x-amz-target-trent-service-revoke-grant'
import { XAmzTargetTrentServiceScheduleKeyDeletionRouter } from './x-amz-target-trent-service-schedule-key-deletion'
import { XAmzTargetTrentServiceSignRouter } from './x-amz-target-trent-service-sign'
import { XAmzTargetTrentServiceTagResourceRouter } from './x-amz-target-trent-service-tag-resource'
import { XAmzTargetTrentServiceUntagResourceRouter } from './x-amz-target-trent-service-untag-resource'
import { XAmzTargetTrentServiceUpdateAliasRouter } from './x-amz-target-trent-service-update-alias'
import { XAmzTargetTrentServiceUpdateCustomKeyStoreRouter } from './x-amz-target-trent-service-update-custom-key-store'
import { XAmzTargetTrentServiceUpdateKeyDescriptionRouter } from './x-amz-target-trent-service-update-key-description'
import { XAmzTargetTrentServiceUpdatePrimaryRegionRouter } from './x-amz-target-trent-service-update-primary-region'
import { XAmzTargetTrentServiceVerifyRouter } from './x-amz-target-trent-service-verify'
import { XAmzTargetTrentServiceVerifyMacRouter } from './x-amz-target-trent-service-verify-mac'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTrentServiceCancelKeyDeletion: XAmzTargetTrentServiceCancelKeyDeletionRouter,
  XAmzTargetTrentServiceConnectCustomKeyStore: XAmzTargetTrentServiceConnectCustomKeyStoreRouter,
  XAmzTargetTrentServiceCreateAlias: XAmzTargetTrentServiceCreateAliasRouter,
  XAmzTargetTrentServiceCreateCustomKeyStore: XAmzTargetTrentServiceCreateCustomKeyStoreRouter,
  XAmzTargetTrentServiceCreateGrant: XAmzTargetTrentServiceCreateGrantRouter,
  XAmzTargetTrentServiceCreateKey: XAmzTargetTrentServiceCreateKeyRouter,
  XAmzTargetTrentServiceDecrypt: XAmzTargetTrentServiceDecryptRouter,
  XAmzTargetTrentServiceDeleteAlias: XAmzTargetTrentServiceDeleteAliasRouter,
  XAmzTargetTrentServiceDeleteCustomKeyStore: XAmzTargetTrentServiceDeleteCustomKeyStoreRouter,
  XAmzTargetTrentServiceDeleteImportedKeyMaterial:
    XAmzTargetTrentServiceDeleteImportedKeyMaterialRouter,
  XAmzTargetTrentServiceDescribeCustomKeyStores:
    XAmzTargetTrentServiceDescribeCustomKeyStoresRouter,
  XAmzTargetTrentServiceDescribeKey: XAmzTargetTrentServiceDescribeKeyRouter,
  XAmzTargetTrentServiceDisableKey: XAmzTargetTrentServiceDisableKeyRouter,
  XAmzTargetTrentServiceDisableKeyRotation: XAmzTargetTrentServiceDisableKeyRotationRouter,
  XAmzTargetTrentServiceDisconnectCustomKeyStore:
    XAmzTargetTrentServiceDisconnectCustomKeyStoreRouter,
  XAmzTargetTrentServiceEnableKey: XAmzTargetTrentServiceEnableKeyRouter,
  XAmzTargetTrentServiceEnableKeyRotation: XAmzTargetTrentServiceEnableKeyRotationRouter,
  XAmzTargetTrentServiceEncrypt: XAmzTargetTrentServiceEncryptRouter,
  XAmzTargetTrentServiceGenerateDataKey: XAmzTargetTrentServiceGenerateDataKeyRouter,
  XAmzTargetTrentServiceGenerateDataKeyPair: XAmzTargetTrentServiceGenerateDataKeyPairRouter,
  XAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintext:
    XAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextRouter,
  XAmzTargetTrentServiceGenerateDataKeyWithoutPlaintext:
    XAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextRouter,
  XAmzTargetTrentServiceGenerateMac: XAmzTargetTrentServiceGenerateMacRouter,
  XAmzTargetTrentServiceGenerateRandom: XAmzTargetTrentServiceGenerateRandomRouter,
  XAmzTargetTrentServiceGetKeyPolicy: XAmzTargetTrentServiceGetKeyPolicyRouter,
  XAmzTargetTrentServiceGetKeyRotationStatus: XAmzTargetTrentServiceGetKeyRotationStatusRouter,
  XAmzTargetTrentServiceGetParametersForImport: XAmzTargetTrentServiceGetParametersForImportRouter,
  XAmzTargetTrentServiceGetPublicKey: XAmzTargetTrentServiceGetPublicKeyRouter,
  XAmzTargetTrentServiceImportKeyMaterial: XAmzTargetTrentServiceImportKeyMaterialRouter,
  XAmzTargetTrentServiceListAliases: XAmzTargetTrentServiceListAliasesRouter,
  XAmzTargetTrentServiceListGrants: XAmzTargetTrentServiceListGrantsRouter,
  XAmzTargetTrentServiceListKeyPolicies: XAmzTargetTrentServiceListKeyPoliciesRouter,
  XAmzTargetTrentServiceListKeys: XAmzTargetTrentServiceListKeysRouter,
  XAmzTargetTrentServiceListResourceTags: XAmzTargetTrentServiceListResourceTagsRouter,
  XAmzTargetTrentServiceListRetirableGrants: XAmzTargetTrentServiceListRetirableGrantsRouter,
  XAmzTargetTrentServicePutKeyPolicy: XAmzTargetTrentServicePutKeyPolicyRouter,
  XAmzTargetTrentServiceReEncrypt: XAmzTargetTrentServiceReEncryptRouter,
  XAmzTargetTrentServiceReplicateKey: XAmzTargetTrentServiceReplicateKeyRouter,
  XAmzTargetTrentServiceRetireGrant: XAmzTargetTrentServiceRetireGrantRouter,
  XAmzTargetTrentServiceRevokeGrant: XAmzTargetTrentServiceRevokeGrantRouter,
  XAmzTargetTrentServiceScheduleKeyDeletion: XAmzTargetTrentServiceScheduleKeyDeletionRouter,
  XAmzTargetTrentServiceSign: XAmzTargetTrentServiceSignRouter,
  XAmzTargetTrentServiceTagResource: XAmzTargetTrentServiceTagResourceRouter,
  XAmzTargetTrentServiceUntagResource: XAmzTargetTrentServiceUntagResourceRouter,
  XAmzTargetTrentServiceUpdateAlias: XAmzTargetTrentServiceUpdateAliasRouter,
  XAmzTargetTrentServiceUpdateCustomKeyStore: XAmzTargetTrentServiceUpdateCustomKeyStoreRouter,
  XAmzTargetTrentServiceUpdateKeyDescription: XAmzTargetTrentServiceUpdateKeyDescriptionRouter,
  XAmzTargetTrentServiceUpdatePrimaryRegion: XAmzTargetTrentServiceUpdatePrimaryRegionRouter,
  XAmzTargetTrentServiceVerify: XAmzTargetTrentServiceVerifyRouter,
  XAmzTargetTrentServiceVerifyMac: XAmzTargetTrentServiceVerifyMacRouter,
})
