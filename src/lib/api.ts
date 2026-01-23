export async function generateImage(
  userImage: File | string, 
  gender: string = "man", 
  age: number = 28, 
  promptOverride?: string,
  simulation?: string,
  orderId?: string
) {
  let imageInput = userImage;

  // If input is a File object, convert to base64 data URI
  if (typeof userImage === 'object' && userImage instanceof File) {
    const buffer = await userImage.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    imageInput = `data:${userImage.type};base64,${base64}`;
  }

  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userImage: imageInput,
      gender,
      age,
      promptOverride,
      simulation,
      orderId,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate image');
  }

  return await response.json();
}
