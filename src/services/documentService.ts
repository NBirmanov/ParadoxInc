import axios from "axios"

class DocumentService {

    async getAllDocuments(): Promise<any[]> {
        try {
            const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts');
            return  data
        }catch (error) {
            console.error(error);
            return [];
        }
    }
}

export default new DocumentService();