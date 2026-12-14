import CapsuleManagerClient from '../capsule-manager-page/CapsuleManagerClient';
import { createToolMetadata } from '../../lib/toolMetadata';

export const metadata = createToolMetadata('capsule-manager');

export default function CapsuleManagerPage() {
  return <CapsuleManagerClient />;
}
