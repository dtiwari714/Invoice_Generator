import axios from "axios";

// export const uploadInvoiceThumbnail = async (imageData) => {

//     const formData = new FormData();
//     formData.append('file', imageData);
//     formData.append('upload_preset', 'invoice_Durgesh');
//     formData.append('cloud_name', 'dplwcwhak');

//     const response = await axios.post(`https://api.cloudinary.com/v1_1/dplwcwhak/image/upload`, formData, {});

//     return response.data.secure_url;
// }
export const uploadInvoiceThumbnail = async (file) => {

    const formData = new FormData();
    formData.append("file", file);   // Blob now
    formData.append("upload_preset", "invoice_Durgesh");

    try {
        const response = await axios.post(
            "https://api.cloudinary.com/v1_1/dkfjubnmr/image/upload",
            formData
        );

        return response.data.secure_url;

    } catch (error) {
        console.log("Cloudinary error:", error.response?.data);
        throw error;
    }
};