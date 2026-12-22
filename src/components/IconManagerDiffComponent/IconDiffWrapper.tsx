import { DocumentIcon } from '@sanity/icons'
import { Badge, Box, Flex, Text } from '@sanity/ui'
import type React from 'react'
import { DiffProps, ObjectDiff } from 'sanity'
import {
  DiffCard,
  DiffTooltip,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import { useTranslation } from '../../hooks/useTranslation'
import { IconManagerType } from '../../types/IconManagerType'
import IconPreview from '../IconPreview'

const IconDiffWrapper = (props: DiffProps<ObjectDiff<IconManagerType>>) => {
  const { t } = useTranslation()
  const { fromValue, toValue, action } = props.diff

  // CASE 1: icon unchanged
  if (action === 'unchanged' && fromValue.icon) {
    return (
      <Flex justify='center' style={{ margin: '10px auto' }}>
        <IconPreview value={fromValue} />
      </Flex>
    )
  }
  // CASE 2: icon changed
  if (action === 'changed' && fromValue.icon && toValue.icon) {
    return (
      <Box style={{ margin: '10px auto' }}>
        <Flex align='center' gap={5}>
          <IconPreview value={fromValue} /> → <IconPreview value={toValue} />
        </Flex>
      </Box>
    )
  }
  // CASE 3: icon removed
  if (action === 'removed' && fromValue.icon && !toValue) {
    return (
      <Box style={{ margin: '10px auto' }}>
        <Flex align='center' gap={5}>
          <IconPreview value={fromValue} /> →{' '}
          <Badge tone='critical' size={1}>
            {t('icon-diff-wrapper.icon-removed.removed')}
          </Badge>
        </Flex>
      </Box>
    )
  }
  // CASE 4: icon added
  if (action === 'added' && toValue.icon) {
    return (
      <Box style={{ margin: '10px auto' }}>
        <Flex align='center' gap={5}>
          <Badge tone='primary' size={1}>
            {t('icon-diff-wrapper.icon-added.empty')}
          </Badge>{' '}
          → <IconPreview value={toValue} />
        </Flex>
      </Box>
    )
  }

  return (
    <DiffTooltip diff={props.diff}>
      {/* React 19 JSX typing conflicts with DiffCard's forwarded ref signature; suppress until upstream types update */}
      <DiffCard diff={props.diff}>
        <Box padding={2}>
          <Flex align='center' gap={3}>
            <DocumentIcon fontSize={32} />
            <Text muted size={2}>
              {t('icon-diff-wrapper.content')}
            </Text>
          </Flex>
        </Box>
      </DiffCard>
    </DiffTooltip>
  )
}

export default IconDiffWrapper
