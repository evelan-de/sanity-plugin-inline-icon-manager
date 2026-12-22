import { Flex } from '@sanity/ui'
import { FieldMember, ObjectInputProps } from 'sanity'
import { FieldPresenceWithOverlay } from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import { useAppStoreContext } from '../../store/context'

interface CustomFieldPresenceProps {
  objectInputProps: ObjectInputProps
}

const CustomFieldPresence = ({ objectInputProps }: CustomFieldPresenceProps) => {
  const sanityFieldPath = useAppStoreContext((s) => s.sanityFieldPath)
  const members = objectInputProps.members as FieldMember[]

  if (
    (Array.isArray(members) && members.length === 0 && !members[0].field && !sanityFieldPath) ||
    members[0].field.presence.length === 0
  )
    return null

  return (
    <Flex justify='flex-end'>
      <FieldPresenceWithOverlay presence={members[0].field.presence} maxAvatars={7} />
    </Flex>
  )
}

export default CustomFieldPresence
