import "server-only";
import ImageKit from "@imagekit/nodejs";

/**
 * @brief Configures and initializes the ImageKit client for accessing image assets.
 */
export default function imageKitConfig(): ImageKit {
  return new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  });
}