import ImageKit from '@imagekit/nodejs';

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});


export async function uploadfile(file){
   const result= await imagekit.files.upload({
        file:file,
        fileName:'music_'+Date.now(),
        folder: "Spotify-Music"
    })

    return result;
}