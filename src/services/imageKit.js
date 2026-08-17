import ImageKit from '@imagekit/nodejs';

const client = new ImageKit({
  publicKey: "public_mBd+8GEar/s+faIM8oFGf6UCLkc=",
  privateKey: "private_DdLK1BFb72Z7i0A52k1RngIVXXE=",
  urlEndpoint: "https://ik.imagekit.io/q2vzb8tbs"
});


async function uploadFile(buffer) {
    
    
const response = await client.files.upload({
  file: buffer.toString("base64"),
    fileName: Date.now() + ".jpg"
});

return response
}

export default uploadFile

